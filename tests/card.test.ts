// @vitest-environment happy-dom
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { TrashPickupCard } from "../src/card";
import { clock } from "../src/clock";
import type { TrashCardConfig } from "../src/types";

const CONFIG: TrashCardConfig = {
  type: "custom:trash-pickup-card",
  title: "Leonard St",
  day: "friday",
  streams: [
    { name: "Trash", kind: "bags", color: "#7b3fa0" },
    { name: "Recycling", kind: "cart" },
  ],
  holidays: "us_ma",
  links: [{ name: "City page", url: "https://example.org/trash" }, { name: "Not a web link", url: "javascript:alert(1)" }],
};

beforeAll(async () => {
  await import("../src/trash-pickup-card");
});

afterEach(() => {
  document.body.replaceChildren();
  clock.now = () => new Date();
});

async function mount(at: string, config: TrashCardConfig = CONFIG): Promise<{ card: TrashPickupCard; root: ShadowRoot }> {
  clock.now = () => new Date(`${at}:00`);
  const card = document.createElement("trash-pickup-card") as TrashPickupCard;
  card.setConfig(config);
  document.body.append(card);
  // Without WebGL the first render falls back to the drawn scene, which takes a second update.
  while (!(await card.updateComplete));
  return { card, root: card.shadowRoot! };
}

const text = (root: ShadowRoot, selector: string) => root.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim();

describe("trash-pickup-card", () => {
  it("registers with the card picker", () => {
    const cards = (window as unknown as { customCards: Array<{ type: string }> }).customCards;
    expect(cards.some((c) => c.type === "trash-pickup-card")).toBe(true);
  });

  it("says to put things out the evening before", async () => {
    const { root } = await mount("2026-12-10T18:30");
    expect(text(root, ".eyebrow")).toBe("Pickup tomorrow");
    expect(text(root, ".action")).toBe("Put it out tonight");
    expect(text(root, ".sub")).toBe("Friday, December 11 · at the curb by 7:00 AM");
    expect(text(root, ".chips")).toBe("Trash Recycling");
    expect(root.querySelector(".guides")).not.toBeNull();
    expect(root.querySelector(".timeline")?.getAttribute("aria-label")).toMatch(/5:00 PM/);
  });

  it("counts down on pickup morning", async () => {
    const { root } = await mount("2026-12-11T06:15");
    expect(text(root, ".eyebrow")).toBe("Pickup today");
    expect(text(root, ".action")).toBe("Out by 7:00 AM");
    expect(text(root, ".sub .left")).toBe("45 min left");
  });

  it("moves on to next week after pickup and asks for the bin back", async () => {
    const { root } = await mount("2026-12-11T21:00");
    expect(text(root, ".eyebrow")).toBe("Picked up this morning");
    expect(text(root, ".action")).toBe("Bring the bin back in");
    expect(text(root, ".sub")).toBe("Next pickup Friday, December 18");
    expect(root.querySelector(".scene")?.getAttribute("aria-label")).toBe("Trash and Recycling collected; the curb is clear.");
  });

  it("explains a holiday delay", async () => {
    const { root } = await mount("2026-12-22T11:00");
    expect(text(root, ".eyebrow")).toBe("Next pickup in 4 days");
    expect(text(root, ".action")).toBe("Put it out Friday evening");
    expect(text(root, ".sub")).toContain("Saturday, December 26");
    expect(text(root, ".banner.holiday")).toContain("Moved to Saturday for Christmas Day");
    expect(root.querySelectorAll(".tile.moved").length).toBe(2);
  });

  it("opens the calendar and the info panel, and only links to web pages", async () => {
    const { card, root } = await mount("2026-12-22T11:00");
    root.querySelector<HTMLButtonElement>(".toggle")!.click();
    root.querySelector<HTMLButtonElement>(".overlay .round")!.click();
    await card.updateComplete;
    expect(root.querySelector(".cell.pickup.moved")?.textContent?.trim()).toBe("26");
    expect(text(root, ".info h2")).toBe("How pickup works");
    expect([...root.querySelectorAll(".links a")].map((a) => a.getAttribute("href"))).toEqual(["https://example.org/trash"]);
  });

  it("draws the scene when WebGL isn't there, or when asked to", async () => {
    for (const config of [CONFIG, { ...CONFIG, scene: "drawn" as const }]) {
      const { root } = await mount("2026-12-07T10:00", config);
      expect(root.querySelector(".gl")).toBeNull();
      expect(root.querySelectorAll(".scene svg.layer").length).toBeGreaterThanOrEqual(4);
      document.body.replaceChildren();
    }
  });

  it("marks things out on this device, and goes back to the clock without marking", async () => {
    localStorage.clear();
    const config = { ...CONFIG, mark_out: true };
    const { card, root } = await mount("2026-12-10T18:30", config);
    const button = root.querySelector<HTMLButtonElement>("button.marking");
    expect(button?.textContent?.trim()).toBe("Mark as out");
    button!.click();
    await card.updateComplete;
    expect(text(root, ".action")).toBe("Out at the curb");
    expect(text(root, ".sub")).toBe("Ready for Friday's pickup · marked 6:30 PM");
    expect(root.querySelector(".guides")).toBeNull();
    expect(root.querySelector("ha-card")?.classList.contains("is-out")).toBe(true);
    root.querySelector<HTMLButtonElement>("button.marking")!.click();
    await card.updateComplete;
    expect(text(root, ".action")).toBe("Put it out tonight");
    document.body.replaceChildren();

    // Off, there's no button, and the scene goes by the clock.
    const plain = await mount("2026-12-10T18:30");
    expect(plain.root.querySelector("button.marking")).toBeNull();
    localStorage.clear();
  });

  it("keeps the mark in a helper, so every screen sees it", async () => {
    const calls: Array<[string, string, Record<string, unknown>]> = [];
    const states: Record<string, { entity_id: string; state: string; attributes: object; last_changed: string }> = {
      "input_boolean.trash_out": { entity_id: "input_boolean.trash_out", state: "on", attributes: {}, last_changed: "2026-12-04T23:00:00Z" },
    };
    const config = { ...CONFIG, mark_out: true, mark_out_entity: "input_boolean.trash_out", weather_entity: "none" };
    const { card, root } = await mount("2026-12-10T18:30", config);
    card.hass = { states, callService: async (domain: string, service: string, data: Record<string, unknown>) => void calls.push([domain, service, data]) } as never;
    await card.updateComplete;
    // On since last week: that doesn't count for this pickup.
    expect(text(root, ".action")).toBe("Put it out tonight");
    root.querySelector<HTMLButtonElement>("button.marking")!.click();
    await new Promise((r) => setTimeout(r));
    await card.updateComplete;
    // Already on, so it's switched off and on again to stamp the time.
    expect(calls.map(([, service]) => service)).toEqual(["turn_off", "turn_on"]);
    expect(calls[1][2]).toEqual({ entity_id: "input_boolean.trash_out" });
    expect(text(root, ".action")).toBe("Out at the curb");
  });

  it("asks for the bins back after pickup, and says when they're in", async () => {
    localStorage.clear();
    const config = { ...CONFIG, mark_out: true };
    const { card, root } = await mount("2026-12-11T16:00", config);
    expect(text(root, ".action")).toBe("Bring the bin back in");
    root.querySelector<HTMLButtonElement>("button.marking")!.click();
    await card.updateComplete;
    expect(text(root, ".action")).toBe("All put away");
    expect(root.querySelector("button.marking")?.textContent?.trim()).toBe("Undo");
    localStorage.clear();
  });

  it("rejects a config it can't use", () => {
    const card = document.createElement("trash-pickup-card") as TrashPickupCard;
    expect(() => card.setConfig({ ...CONFIG, day: "fryday" as never })).toThrow(/day must be one of/);
    expect(() => card.setConfig({ ...CONFIG, streams: [{ name: "Recycling", every: 2 }] })).toThrow(/set starting/);
    expect(() => card.setConfig({ ...CONFIG, out_by: "7am" })).toThrow(/24-hour time/);
    expect(() => card.setConfig({ ...CONFIG, scene: "4d" as never })).toThrow(/scene must be one of/);
    expect(() => card.setConfig({ ...CONFIG, weather_entity: "sensor.temperature" })).toThrow(/weather_entity/);
    expect(() => card.setConfig({ ...CONFIG, mark_out: true, mark_out_entity: "switch.porch" })).toThrow(/input_boolean/);
  });
});
