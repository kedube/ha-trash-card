import "../src/trash-pickup-card";
import type { TrashPickupCard } from "../src/card";
import { clock } from "../src/clock";
import type { TrashPickupCardEditor } from "../src/editor";
import type { TrashCardConfig } from "../src/types";
import { fakeHass } from "./fake-hass";
import { DEV_CONFIG, SCENARIOS } from "./scenarios";

// URL parameters make screenshots reproducible:
// ?scenario=tonight&theme=dark&width=500&anim=0&editor=1&info=1&calendar=1&h24=1&scene=drawn
// ?at=2027-01-01T08:00 shows any moment; with neither, the card runs on the real clock.
// ?weather=rainy&wind=30 adds a weather entity; ?mark=1 turns on marking as out, ?out=1 starts it marked.
const params = new URLSearchParams(location.search);
let scenario = params.get("scenario") ?? (params.get("at") ? "" : "live");
let fixed: Date | undefined = params.get("at") ? new Date(params.get("at")!) : undefined;
let dark = params.get("theme") === "dark";
let width = Number(params.get("width") ?? 500);
const hour12 = params.get("h24") === "1" ? false : undefined;
let config: TrashCardConfig = {
  ...DEV_CONFIG,
  animation: params.get("anim") !== "0",
  calendar: params.get("calendar") === "1" ? "open" : "collapsed",
  ...(params.get("scene") === "drawn" ? { scene: "drawn" as const } : {}),
  ...(params.get("mark") === "1" ? { mark_out: true, mark_out_entity: "input_boolean.trash_out" } : {}),
};
const weather = params.get("weather") ?? undefined;
const wind = params.get("wind") ? Number(params.get("wind")) : undefined;
// The helper starts off, unless asked to start marked as out a few minutes ago.
let out: { on: boolean; changed: Date } | undefined;

clock.now = () => fixed ?? new Date();

const stage = document.getElementById("stage")!;
const editorHost = document.getElementById("editor-host")!;
const configOut = document.getElementById("config")!;

let card = makeCard();
const editor = document.createElement("trash-pickup-card-editor") as TrashPickupCardEditor;
editor.setConfig(config);
editor.addEventListener("config-changed", (ev) => {
  config = (ev as CustomEvent<{ config: TrashCardConfig }>).detail.config;
  configOut.textContent = JSON.stringify(config, null, 2);
  try {
    card.setConfig(config);
  } catch (e) {
    configOut.textContent += `\n\n${(e as Error).message}`;
  }
});
editorHost.prepend(editor);
editorHost.hidden = params.get("editor") !== "1";
configOut.textContent = JSON.stringify(config, null, 2);

function makeCard(): TrashPickupCard {
  const el = document.createElement("trash-pickup-card") as TrashPickupCard;
  el.setConfig(config);
  stage.replaceChildren(el);
  return el;
}

function choose(key: string): void {
  scenario = key;
  fixed = key === "live" ? undefined : new Date(SCENARIOS[key].at);
  // A new card starts from the new time, as one would after a page load.
  card = makeCard();
  render();
}

function render(): void {
  document.body.classList.toggle("dark", dark);
  stage.style.width = `${width}px`;
  out ??= { on: params.get("out") === "1", changed: new Date(clock.now().getTime() - 20 * 60_000) };
  card.hass = fakeHass(clock.now(), {
    dark,
    hour12,
    weather,
    wind,
    out,
    onService: (_domain, service) => {
      out = { on: service === "turn_on", changed: clock.now() };
      render();
    },
  });
  editor.hass = card.hass;
  for (const el of document.querySelectorAll<HTMLButtonElement>("[data-key]")) el.classList.toggle("active", el.dataset.key === scenario);
  for (const el of document.querySelectorAll<HTMLButtonElement>("[data-width]")) el.classList.toggle("active", Number(el.dataset.width) === width);
}

function button(label: string, onClick: () => void, attrs: Record<string, string> = {}): HTMLButtonElement {
  const b = document.createElement("button");
  b.textContent = label;
  for (const [k, v] of Object.entries(attrs)) b.setAttribute(k, v);
  b.addEventListener("click", onClick);
  return b;
}

const controls = document.getElementById("controls")!;
controls.append(button("Now", () => choose("live"), { "data-key": "live" }));
for (const [key, s] of Object.entries(SCENARIOS)) controls.append(button(s.label, () => choose(key), { "data-key": key }));

const view = document.getElementById("view")!;
for (const w of [360, 500, 1000]) {
  view.append(button(`${w}px`, () => ((width = w), render()), { "data-width": String(w) }));
}
view.append(
  button("Dark", () => ((dark = !dark), render())),
  button("Editor", () => (editorHost.hidden = !editorHost.hidden)),
);

if (scenario && scenario !== "live" && SCENARIOS[scenario]) fixed = new Date(SCENARIOS[scenario].at);
card = makeCard();
render();
setInterval(render, 60_000);

// Open the info panel straight away for screenshots of it.
if (params.get("info") === "1") {
  void card.updateComplete.then(() => card.renderRoot.querySelector<HTMLButtonElement>(".overlay .round")?.click());
}
