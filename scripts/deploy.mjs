// Copies the build into Home Assistant's www folder, e.g. the config share
// mounted from the Samba app, to try a change before releasing it.
// Usage: npm run deploy -- /Volumes/config/www   (or set HA_WWW)
import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const arg = process.argv[2] ?? process.env.HA_WWW;
if (!arg) {
  console.error("Usage: npm run deploy -- <path to Home Assistant's /config/www>");
  process.exit(1);
}
const target = resolve(arg);
if (!existsSync(target)) {
  console.error(`${target} not found. Is the Home Assistant config share mounted?`);
  process.exit(1);
}

for (const file of ["trash-pickup-card.js", "trash-pickup-card.js.map"]) {
  cpSync(resolve(import.meta.dirname, "../dist", file), resolve(target, file));
}

console.log(`Copied the card to ${target}.`);
console.log("Add /local/trash-pickup-card.js?v=<n> as a dashboard resource, and raise ?v= after each deploy.");
