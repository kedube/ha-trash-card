import type { Season, Sky } from "./scene";
import type { HomeAssistant } from "./types";

/**
 * The sky to draw: from the Sun integration's elevation when it's set up, otherwise from the clock.
 * Between 6° below and 8° above the horizon is dawn while the sun is rising and dusk while it sets.
 */
export function skyFor(hass: HomeAssistant | undefined, now: Date): Sky {
  const sun = hass?.states["sun.sun"];
  const elevation = Number(sun?.attributes.elevation);
  if (sun && Number.isFinite(elevation)) {
    if (elevation > 8) return "day";
    if (elevation < -6) return "night";
    return sun.attributes.rising === true ? "dawn" : "dusk";
  }
  const hour = now.getHours() + now.getMinutes() / 60;
  if (hour >= 6 && hour < 7.5) return "dawn";
  if (hour >= 7.5 && hour < 17) return "day";
  if (hour >= 17 && hour < 18.5) return "dusk";
  return "night";
}

/** Meteorological seasons, flipped south of the equator when Home Assistant knows the home's latitude. */
export function seasonFor(hass: HomeAssistant | undefined, now: Date): Season {
  const south = (hass?.config?.latitude ?? 0) < 0;
  const month = (now.getMonth() + (south ? 6 : 0)) % 12;
  if (month === 11 || month <= 1) return "winter";
  if (month <= 4) return "spring";
  if (month <= 7) return "summer";
  return "autumn";
}

export interface SunPosition {
  /** Degrees above the horizon. */
  elevation: number;
  /** Degrees clockwise from north. */
  azimuth: number;
}

/**
 * Where the sun is: from the Sun integration when it reports both angles, otherwise worked out from
 * the date and the home's location. Without a longitude, the middle of the home's time zone is used.
 */
export function sunFor(hass: HomeAssistant | undefined, now: Date): SunPosition {
  const sun = hass?.states["sun.sun"]?.attributes;
  const elevation = Number(sun?.elevation);
  const azimuth = Number(sun?.azimuth);
  if (sun && Number.isFinite(elevation) && Number.isFinite(azimuth)) return { elevation, azimuth };
  const latitude = hass?.config?.latitude ?? 40;
  const longitude = hass?.config?.longitude ?? -standardOffset(now) / 4;
  return solarPosition(now, latitude, longitude);
}

/** Minutes the local standard time (not daylight saving) is behind UTC. */
function standardOffset(now: Date): number {
  const year = now.getFullYear();
  return Math.max(new Date(year, 0, 1).getTimezoneOffset(), new Date(year, 6, 1).getTimezoneOffset());
}

const RAD = Math.PI / 180;

/** The sun's position to within a fraction of a degree, from the low-precision formulas of the Astronomical Almanac. */
export function solarPosition(at: Date, latitude: number, longitude: number): SunPosition {
  const d = at.getTime() / 86_400_000 - 10_957.5; // days since 2000-01-01 12:00 UTC
  const g = (357.529 + 0.98560028 * d) * RAD;
  const q = 280.459 + 0.98564736 * d;
  const lambda = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const epsilon = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(epsilon) * Math.sin(lambda), Math.cos(lambda));
  const dec = Math.asin(Math.sin(epsilon) * Math.sin(lambda));
  const sidereal = (280.46061837 + 360.98564736629 * d + longitude) * RAD;
  const hour = sidereal - ra;
  const lat = latitude * RAD;
  const elevation = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hour));
  const azimuth = Math.atan2(Math.sin(hour), Math.cos(hour) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)) + Math.PI;
  return { elevation: elevation / RAD, azimuth: ((azimuth / RAD) % 360 + 360) % 360 };
}
