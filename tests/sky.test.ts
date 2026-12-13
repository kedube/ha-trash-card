import { describe, expect, it } from "vitest";
import { solarPosition, sunFor } from "../src/sky";
import type { HomeAssistant } from "../src/types";

const hass = (attributes: Record<string, unknown>, config = {}): HomeAssistant => ({
  states: { "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes } },
  config,
});

describe("sun position", () => {
  it("puts the sun high in the south at a Boston midsummer noon", () => {
    const { elevation, azimuth } = solarPosition(new Date("2026-06-21T16:41:00Z"), 42.36, -71.06);
    expect(elevation).toBeCloseTo(71, 0);
    expect(Math.abs(azimuth - 180)).toBeLessThan(5);
  });

  it("puts it on the horizon in the southeast at a Boston December sunrise", () => {
    const { elevation, azimuth } = solarPosition(new Date("2026-12-11T12:05:00Z"), 42.36, -71.06);
    expect(Math.abs(elevation)).toBeLessThan(1.5);
    expect(azimuth).toBeGreaterThan(115);
    expect(azimuth).toBeLessThan(125);
  });

  it("takes the Sun integration's angles when it has both", () => {
    expect(sunFor(hass({ elevation: 12.5, azimuth: 201 }), new Date())).toEqual({ elevation: 12.5, azimuth: 201 });
  });

  it("works it out from the home's location otherwise", () => {
    const at = new Date("2026-06-21T16:41:00Z");
    const sun = sunFor(hass({ elevation: 30 }, { latitude: 42.36, longitude: -71.06 }), at);
    expect(sun).toEqual(solarPosition(at, 42.36, -71.06));
  });
});
