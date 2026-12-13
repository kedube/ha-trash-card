// Release versions are MAJOR.MM with a two-digit minor: 0.01, 0.02 … 0.99, 1.00, 1.01 …
// package.json holds the current version, and release tags carry it as-is, without a "v".
const PATTERN = /^(0|[1-9]\d*)\.(\d{2})$/;

/** The first release, and the first of a first major release. */
export const FIRST = { minor: "0.01", major: "1.00" };

/** @typedef {"minor" | "major"} Bump */

/** @param {string} version */
export function parseVersion(version) {
  const match = PATTERN.exec(version);
  return match ? { major: Number(match[1]), minor: Number(match[2]) } : null;
}

/** Negative when a is lower than b, zero when equal, positive when higher. */
export function compareVersions(/** @type {string} */ a, /** @type {string} */ b) {
  const x = mustParse(a);
  const y = mustParse(b);
  return x.major - y.major || x.minor - y.minor;
}

/** The next minor version: 0.01 → 0.02 … 0.99 → 1.00. */
export function nextVersion(/** @type {string} */ version) {
  const { major, minor } = mustParse(version);
  return minor === 99 ? `${major + 1}.00` : `${major}.${String(minor + 1).padStart(2, "0")}`;
}

/** The next major version: 0.37 → 1.00, 1.99 → 2.00. */
export function nextMajor(/** @type {string} */ version) {
  return `${mustParse(version).major + 1}.00`;
}

/**
 * The version a minor or major release publishes. It counts from the latest release, or
 * starts at 0.01 (minor) or 1.00 (major) when there is none yet. A version already raised in
 * package.json but never released is kept when it's higher, so a release that failed
 * halfway is published, not skipped.
 * @param {{ current: string; latest: string | null; bump: Bump }} state
 */
export function releaseVersion({ current, latest, bump }) {
  const raised = latest ? (bump === "major" ? nextMajor(latest) : nextVersion(latest)) : FIRST[bump];
  return compareVersions(current, raised) > 0 ? current : raised;
}

/** The highest release version among the tags; tags in any other form (v1.00, 1.0.0) are ignored. */
export function latestVersion(/** @type {string[]} */ tags) {
  const versions = tags.filter((tag) => parseVersion(tag)).sort(compareVersions);
  return versions[versions.length - 1] ?? null;
}

function mustParse(/** @type {string} */ version) {
  const parsed = parseVersion(version);
  if (!parsed) throw new Error(`"${version}" is not a release version. Use MAJOR.MM, such as 1.00 or 1.01.`);
  return parsed;
}
