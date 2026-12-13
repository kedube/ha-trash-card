import { solarPosition } from "../src/sky";
import type { HomeAssistant } from "../src/types";

/** Somewhere in Massachusetts, to match the dev config's holidays. */
const HOME = { latitude: 42.6, longitude: -71.3 };

/**
 * A stand-in for Home Assistant's `hass` object with just what the card reads:
 * the Sun integration, the user's language and clock settings, and the theme.
 */
export interface FakeOptions {
  dark: boolean;
  hour12?: boolean;
  /** A weather condition for weather.home, such as rainy; none without. */
  weather?: string;
  /** Wind in km/h, and where it comes from. */
  wind?: number;
  windFrom?: number;
  /** The mark-as-out helper's state, and when it last changed. */
  out?: { on: boolean; changed: Date };
  /** Called when the card switches the helper. */
  onService?: (domain: string, service: string, data?: Record<string, unknown>) => void;
}

export function fakeHass(now: Date, options: FakeOptions): HomeAssistant {
  const { elevation, azimuth } = solarPosition(now, HOME.latitude, HOME.longitude);
  const rising = azimuth < 180;
  const states: HomeAssistant["states"] = {
    "sun.sun": {
      entity_id: "sun.sun",
      state: elevation > 0 ? "above_horizon" : "below_horizon",
      attributes: { elevation: Math.round(elevation * 100) / 100, azimuth: Math.round(azimuth * 100) / 100, rising },
    },
  };
  if (options.weather) {
    states["weather.home"] = {
      entity_id: "weather.home",
      state: options.weather,
      attributes: { temperature: 4, wind_speed: options.wind ?? 9, wind_speed_unit: "km/h", wind_bearing: options.windFrom ?? 250 },
    };
  }
  if (options.out) {
    const changed = options.out.changed.toISOString();
    states["input_boolean.trash_out"] = {
      entity_id: "input_boolean.trash_out",
      state: options.out.on ? "on" : "off",
      attributes: { friendly_name: "Trash out" },
      last_changed: changed,
      last_updated: changed,
    };
  }
  return {
    states,
    callService: async (domain, service, data) => options.onService?.(domain, service, data),
    language: "en",
    locale: { language: "en", time_format: options.hour12 === false ? "24" : "language", first_weekday: "language" },
    themes: { darkMode: options.dark },
    config: { time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone, ...HOME },
  };
}
