// Raises the version in package.json and package-lock.json for the next release, then rebuilds
// the bundle, which embeds the version in its console banner.
//   npm run bump              minor: the next 0.01 after the latest release, 0.37 → 0.38, 0.99 → 1.00
//   npm run bump -- major     major: the next whole number, 0.37 → 1.00
//   npm run bump -- 1.50      a specific version, higher than the latest release
// Counts from the latest release tag, so pull first. Merging the bump into main publishes it.
// The Release workflow runs this when a release is started by hand in GitHub Actions, and reads
// its outputs: version=0.38, changed=true|false (false when package.json already held it).
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { compareVersions, latestVersion, parseVersion, releaseVersion } from "./version.mjs";

const root = new URL("../../", import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, root), "utf8"));
const write = (file, data) => writeFileSync(new URL(file, root), `${JSON.stringify(data, null, 2)}\n`);
const fail = (message) => {
  console.error(process.env.GITHUB_ACTIONS === "true" ? `::error::${message}` : message);
  process.exit(1);
};

const pkg = read("package.json");
const current = pkg.version;
if (!parseVersion(current)) fail(`package.json version "${current}" must be MAJOR.MM, such as 1.00 or 1.01.`);

const tags = execFileSync("git", ["tag", "--list"], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);
const latest = latestVersion(tags);

const arg = process.argv[2] ?? "minor";
let target;
if (arg === "minor" || arg === "major") {
  target = releaseVersion({ current, latest, bump: arg });
} else if (parseVersion(arg)) {
  if (compareVersions(arg, current) <= 0) fail(`${arg} is not higher than the current version ${current}.`);
  if (latest && compareVersions(arg, latest) <= 0) fail(`${arg} is not higher than the latest release ${latest}.`);
  target = arg;
} else {
  fail(`"${arg}" is not minor, major or a release version such as 1.00.`);
}

const changed = target !== current;
if (changed) {
  pkg.version = target;
  write("package.json", pkg);

  const lock = read("package-lock.json");
  lock.version = target;
  lock.packages[""].version = target;
  write("package-lock.json", lock);

  execFileSync("npm", ["run", "build"], { cwd: root, stdio: "inherit" });
  console.log(`\nVersion ${current} → ${target}${latest ? ` (latest release ${latest})` : " (first release)"}.`);
  console.log("Commit package.json, package-lock.json and dist/.");
} else {
  console.log(`${target} is already in package.json and hasn't been released yet, so there is nothing to raise.`);
}

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `version=${target}\nchanged=${changed}\n`);
}
