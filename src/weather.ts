import type { HassEntity, HomeAssistant } from "./types";

/** The weather as the scene shows it. Amounts run from 0 to 1. */
export interface Weather {
  /** Home Assistant's condition, such as rainy or partlycloudy. */
  condition: string;
  /** How much of the sky is cloud. */
  clouds: number;
  rain: number;
  snow: number;
  fog: number;
  lightning: boolean;
  /** Metres per second. */
  wind: number;
  /** The compass bearing the wind comes from, in degrees. */
  windFrom: number;
}

type Look = Omit<Weather, "condition" | "wind" | "windFrom"> & { wind?: number };

/** What each of Home Assistant's weather conditions looks like. */
const CONDITIONS: Record<string, Look> = {
  "clear-night": { clouds: 0.05, rain: 0, snow: 0, fog: 0, lightning: false },
  sunny: { clouds: 0.08, rain: 0, snow: 0, fog: 0, lightning: false },
  partlycloudy: { clouds: 0.45, rain: 0, snow: 0, fog: 0, lightning: false },
  cloudy: { clouds: 0.92, rain: 0, snow: 0, fog: 0, lightning: false },
  fog: { clouds: 0.85, rain: 0, snow: 0, fog: 1, lightning: false },
  rainy: { clouds: 0.95, rain: 0.55, snow: 0, fog: 0.15, lightning: false },
  pouring: { clouds: 1, rain: 1, snow: 0, fog: 0.3, lightning: false },
  hail: { clouds: 0.95, rain: 0.75, snow: 0, fog: 0.1, lightning: false },
  lightning: { clouds: 0.9, rain: 0, snow: 0, fog: 0, lightning: true },
  "lightning-rainy": { clouds: 1, rain: 0.85, snow: 0, fog: 0.2, lightning: true },
  snowy: { clouds: 0.95, rain: 0, snow: 0.65, fog: 0.2, lightning: false },
  "snowy-rainy": { clouds: 0.95, rain: 0.35, snow: 0.35, fog: 0.2, lightning: false },
  windy: { clouds: 0.3, rain: 0, snow: 0, fog: 0, lightning: false, wind: 11 },
  "windy-variant": { clouds: 0.65, rain: 0, snow: 0, fog: 0, lightning: false, wind: 11 },
  exceptional: { clouds: 0.7, rain: 0, snow: 0, fog: 0, lightning: false },
};

/** Metres per second in each of the units Home Assistant reports wind in. */
const WIND_UNITS: Record<string, number> = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048, Beaufort: 0 };

/**
 * The weather entity to read: the one configured, else the first weather entity in the house, or
 * none when the config says `weather_entity: none`.
 */
export function weatherEntity(hass: HomeAssistant | undefined, configured: string | undefined): HassEntity | undefined {
  if (!hass || configured === "none") return undefined;
  if (configured) return hass.states[configured];
  const id = Object.keys(hass.states)
    .filter((k) => k.startsWith("weather."))
    .sort()[0];
  return id ? hass.states[id] : undefined;
}

/** The weather now, from a Home Assistant weather entity; undefined when there's none or it's unavailable. */
export function weatherFrom(entity: HassEntity | undefined): Weather | undefined {
  const look = entity && CONDITIONS[entity.state];
  if (!entity || !look) return undefined;
  const a = entity.attributes;
  const coverage = Number(a.cloud_coverage);
  // A reported cloud cover refines the condition, but rain still comes from a cloudy sky.
  const clouds = Number.isFinite(coverage) ? Math.max(Math.min(1, Math.max(0, coverage / 100)), look.rain || look.snow ? 0.85 : 0) : look.clouds;
  const unit = String(a.wind_speed_unit ?? "km/h");
  const speed = Number(a.wind_speed);
  const wind = Number.isFinite(speed) ? (unit === "Beaufort" ? beaufort(speed) : speed * (WIND_UNITS[unit] ?? 1 / 3.6)) : 0;
  const bearing = Number(a.wind_bearing);
  return {
    condition: entity.state,
    clouds,
    rain: look.rain,
    snow: look.snow,
    fog: look.fog,
    lightning: look.lightning,
    wind: Math.max(wind, look.wind ?? 0),
    windFrom: Number.isFinite(bearing) ? bearing : compass(String(a.wind_bearing ?? "")),
  };
}

/**
 * How dark the underside of the cloud is, 0 to 1: about a third under a plain overcast, paler for
 * snow and fog, darker the harder it rains, and darkest in a thunderstorm. Both scenes use it.
 */
export function cloudDarkness(w: Pick<Weather, "rain" | "snow" | "fog" | "lightning"> | undefined): number {
  if (!w) return 0.32;
  return Math.min(0.95, Math.max(0, 0.32 + w.rain * 0.38 + (w.lightning ? 0.25 : 0) - w.snow * 0.12 - w.fog * 0.1));
}

/** A short key that changes only when the scene would look different. */
export function weatherKey(w: Weather | undefined): string {
  if (!w) return "";
  return [w.condition, Math.round(w.clouds * 10), Math.round(w.wind / 2), Math.round(w.windFrom / 30)].join(":");
}

function beaufort(force: number): number {
  return 0.836 * Math.pow(Math.max(0, force), 1.5);
}

const POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

/** Some integrations give the bearing as a compass point. */
function compass(point: string): number {
  const i = POINTS.indexOf(point.toUpperCase());
  return i < 0 ? 270 : i * 22.5;
}
