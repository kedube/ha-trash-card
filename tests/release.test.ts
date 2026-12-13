import { describe, expect, it } from "vitest";
import { compareVersions, latestVersion, nextMajor, nextVersion, parseVersion, releaseVersion } from "../scripts/release/version.mjs";

describe("release versions", () => {
  it("reads only MAJOR.MM", () => {
    expect(parseVersion("0.01")).toEqual({ major: 0, minor: 1 });
    expect(parseVersion("12.40")).toEqual({ major: 12, minor: 40 });
    for (const bad of ["0.1", "1.0.0", "v1.00", "01.00", "1.001", ""]) expect(parseVersion(bad)).toBeNull();
  });

  it("orders by major, then minor", () => {
    expect(compareVersions("0.09", "0.10")).toBeLessThan(0);
    expect(compareVersions("0.99", "1.00")).toBeLessThan(0);
    expect(compareVersions("2.00", "1.99")).toBeGreaterThan(0);
    expect(compareVersions("1.05", "1.05")).toBe(0);
  });

  it("counts minors up to .99, then rolls over to the next major", () => {
    expect(nextVersion("0.01")).toBe("0.02");
    expect(nextVersion("0.09")).toBe("0.10");
    expect(nextVersion("0.99")).toBe("1.00");
    expect(nextVersion("1.99")).toBe("2.00");
  });

  it("jumps to the next whole number for a major", () => {
    expect(nextMajor("0.37")).toBe("1.00");
    expect(nextMajor("1.00")).toBe("2.00");
  });

  it("finds the latest release among the tags", () => {
    expect(latestVersion([])).toBeNull();
    expect(latestVersion(["0.09", "0.10", "0.02", "v9.00", "1.0.0"])).toBe("0.10");
  });

  it("starts at 0.01, or 1.00 for a major", () => {
    expect(releaseVersion({ current: "0.01", latest: null, bump: "minor" })).toBe("0.01");
    expect(releaseVersion({ current: "0.01", latest: null, bump: "major" })).toBe("1.00");
  });

  it("counts from the latest release", () => {
    expect(releaseVersion({ current: "0.37", latest: "0.37", bump: "minor" })).toBe("0.38");
    expect(releaseVersion({ current: "0.99", latest: "0.99", bump: "minor" })).toBe("1.00");
    expect(releaseVersion({ current: "0.37", latest: "0.37", bump: "major" })).toBe("1.00");
  });

  it("publishes a version raised but never released instead of skipping it", () => {
    expect(releaseVersion({ current: "0.38", latest: "0.37", bump: "minor" })).toBe("0.38");
    expect(releaseVersion({ current: "0.38", latest: "0.37", bump: "major" })).toBe("1.00");
  });
});
