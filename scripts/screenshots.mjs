// Takes screenshots of the dev page for the README and for checking changes.
//   npm run shots                     every shot below, into docs/images/
//   npm run shots -- tonight morning  only the named shots
// Uses the installed Google Chrome, so Playwright needs no browser download.
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const root = resolve(import.meta.dirname, "..");
const out = resolve(root, "docs/images");

/** name → dev page query */
const SHOTS = {
  later: "scenario=later",
  tonight: "scenario=tonight",
  morning: "scenario=morning",
  collected: "scenario=collected",
  holiday: "scenario=holiday",
  "holiday-night": "scenario=holiday-night&theme=dark",
  spring: "scenario=spring",
  summer: "scenario=summer",
  autumn: "scenario=autumn",
  wide: "scenario=holiday&width=1000&calendar=1",
  calendar: "scenario=holiday&calendar=1",
  info: "scenario=holiday&info=1",
  dark: "scenario=tonight&theme=dark&calendar=1",
  narrow: "scenario=collected&width=360",
  drawn: "scenario=tonight&scene=drawn",
  marked: "scenario=tonight&mark=1&out=1",
  rain: "scenario=autumn&weather=pouring&wind=30",
  snow: "scenario=later&weather=snowy",
  editor: "scenario=later&editor=1",
};

const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : Object.keys(SHOTS);
for (const n of names) if (!SHOTS[n]) throw new Error(`Unknown shot "${n}". Known: ${Object.keys(SHOTS).join(", ")}`);

mkdirSync(out, { recursive: true });
const server = await createServer({ root, logLevel: "error", server: { port: 0 } });
await server.listen();
const base = server.resolvedUrls.local[0];
// Ask for the GPU, so the 3D scene renders as it does in a browser rather than in software.
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
try {
  const page = await browser.newPage({ viewport: { width: 1180, height: 1400 }, deviceScaleFactor: 2 });
  page.on("pageerror", (e) => console.error(`page error: ${e.message}`));
  for (const name of names) {
    await page.goto(`${base}dev/?anim=0&${SHOTS[name]}`);
    await page.locator("trash-pickup-card").waitFor();
    // The 3D scene fades in once its shaders are compiled and its first frame is drawn.
    await page.waitForFunction(() => {
      const root = document.querySelector("trash-pickup-card")?.shadowRoot;
      if (!root) return false;
      if (!root.querySelector(".gl")) return true;
      return root.querySelector(".gl canvas")?.style.opacity === "1";
    }, null, { timeout: 60_000 });
    await page.waitForTimeout(700);
    const target = name === "editor" ? page.locator("#editor-host") : page.locator("#stage");
    await target.screenshot({ path: resolve(out, `${name}.png`) });
    console.log(`docs/images/${name}.png`);
  }
} finally {
  await browser.close();
  await server.close();
}
