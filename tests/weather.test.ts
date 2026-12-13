import { describe, expect, it } from "vitest";
import type { HassEntity, HomeAssistant } from "../src/types";
import { weatherEntity, weatherFrom, weatherKey } from "../src/weather";

const entity = (state: string, attributes: Record<string, unknown> = {}): HassEntity => ({ entity_id: "weather.home", state, attributes });

describe("weather", () => {
  it("reads the condition, cloud cover and wind", () => {
    const w = weatherFrom(entity("partlycloudy", { cloud_coverage: 30, wind_speed: 36, wind_speed_unit: "km/h", wind_bearing: 250 }))!;
    expect(w.condition).toBe("partlycloudy");
    expect(w.clouds).toBeCloseTo(0.3);
    expect(w.rain).toBe(0);
    expect(w.wind).toBeCloseTo(10);
    expect(w.windFrom).toBe(250);
  });

  it("keeps the sky grey while it rains or snows, whatever the cloud cover says", () => {
    expect(weatherFrom(entity("rainy", { cloud_coverage: 20 }))!.clouds).toBe(0.85);
    expect(weatherFrom(entity("snowy"))!.snow).toBeGreaterThan(0.5);
    expect(weatherFrom(entity("lightning-rainy"))!.lightning).toBe(true);
  });

  it("converts wind units and compass points", () => {
    expect(weatherFrom(entity("sunny", { wind_speed: 10, wind_speed_unit: "mph" }))!.wind).toBeCloseTo(4.47, 1);
    expect(weatherFrom(entity("sunny", { wind_speed: 10, wind_speed_unit: "kn" }))!.wind).toBeCloseTo(5.14, 1);
    expect(weatherFrom(entity("sunny", { wind_speed: 6, wind_speed_unit: "Beaufort" }))!.wind).toBeGreaterThan(10);
    expect(weatherFrom(entity("sunny", { wind_bearing: "SW" }))!.windFrom).toBe(225);
    // A windy condition blows even when the speed isn't reported.
    expect(weatherFrom(entity("windy"))!.wind).toBeGreaterThanOrEqual(11);
  });

  it("ignores states it doesn't know", () => {
    expect(weatherFrom(entity("unavailable"))).toBeUndefined();
    expect(weatherFrom(undefined)).toBeUndefined();
    expect(weatherKey(undefined)).toBe("");
  });

  it("finds the house's weather entity unless told otherwise", () => {
    const hass = { states: { "weather.b": entity("sunny"), "weather.a": entity("rainy"), "sun.sun": entity("above_horizon") } } as unknown as HomeAssistant;
    expect(weatherEntity(hass, undefined)?.state).toBe("rainy");
    expect(weatherEntity(hass, "weather.b")?.state).toBe("sunny");
    expect(weatherEntity(hass, "none")).toBeUndefined();
    expect(weatherEntity(undefined, undefined)).toBeUndefined();
  });
});
