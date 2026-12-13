import { isDateKey } from "./dates";
import { HOLIDAYS, PRESETS, isHolidayKey, type Holiday, type HolidayKey, type HolidayPreset } from "./holidays";
import type { DelayRule, ScheduleRules } from "./schedule";
import type { CalendarMode, HolidayConfig, SceneMode, StreamConfig, StreamKind, StreamSymbol, TrashCardConfig, Weekday } from "./types";

export const WEEKDAYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
export const KINDS: StreamKind[] = ["bags", "cart", "crate"];
const DELAYS: DelayRule[] = ["week", "day", "none"];
const CALENDAR: CalendarMode[] = ["collapsed", "open", "hidden"];
const SCENES: SceneMode[] = ["3d", "drawn"];

export const DEFAULT_OUT_BY = "07:00";
export const DEFAULT_REMIND_AT = "17:00";

/** A stream as the card draws it, with every default filled in. */
export interface Stream {
  name: string;
  kind: StreamKind;
  color: string;
  symbol: StreamSymbol;
  every: number;
  starting?: string;
}

export interface CardSettings {
  title?: string;
  rules: ScheduleRules;
  streams: Stream[];
  animation: boolean;
  scene: SceneMode;
  /** A weather entity id, "none", or undefined to use the first one in the house. */
  weatherEntity?: string;
  markOut: boolean;
  markOutEntity?: string;
  calendar: CalendarMode;
  upcoming: number;
  note?: string;
  links: Array<{ name: string; url: string }>;
}

/** The config the card picker starts from. */
export const STUB_CONFIG: Omit<TrashCardConfig, "type"> = {
  day: "monday",
  out_by: DEFAULT_OUT_BY,
  streams: [
    { name: "Trash", kind: "cart" },
    { name: "Recycling", kind: "cart" },
  ],
  holidays: "us",
};

/** Checks a config and fills in defaults. Throws an Error that Home Assistant shows in place of the card. */
export function settingsFrom(config: TrashCardConfig): CardSettings {
  if (!config || typeof config !== "object") throw new Error("The card needs a config.");
  const day = WEEKDAYS.indexOf((config.day ?? "monday").toLowerCase() as Weekday);
  if (day < 0) throw new Error(`day must be one of ${WEEKDAYS.join(", ")}.`);

  const streams = (config.streams?.length ? config.streams : [{ name: "Trash" }]).map(streamFrom);
  const holidays = holidaysFrom(config.holidays);
  const calendar = config.calendar ?? "collapsed";
  if (!CALENDAR.includes(calendar)) throw new Error(`calendar must be one of ${CALENDAR.join(", ")}.`);
  const scene = config.scene ?? "3d";
  if (!SCENES.includes(scene)) throw new Error(`scene must be one of ${SCENES.join(", ")}.`);
  const weatherEntity = config.weather_entity?.trim() || undefined;
  if (weatherEntity && weatherEntity !== "none" && !/^weather\.\w+$/.test(weatherEntity)) {
    throw new Error("weather_entity must be a weather entity, such as weather.home, or none.");
  }
  const markOutEntity = config.mark_out_entity?.trim() || undefined;
  if (markOutEntity && !/^input_boolean\.\w+$/.test(markOutEntity)) {
    throw new Error("mark_out_entity must be an input_boolean helper, such as input_boolean.trash_out.");
  }
  const upcoming = config.upcoming ?? 5;
  if (!Number.isInteger(upcoming) || upcoming < 0 || upcoming > 12) throw new Error("upcoming must be a whole number from 0 to 12.");

  return {
    title: config.title?.trim() || undefined,
    rules: {
      day,
      outBy: parseTime(config.out_by ?? DEFAULT_OUT_BY, "out_by"),
      remindAt: parseTime(config.remind_at ?? DEFAULT_REMIND_AT, "remind_at"),
      delay: holidays.delay,
      holidays: { keys: holidays.keys, extra: holidays.extra, observed: holidays.observed },
      streams: streams.map((s) => ({ every: s.every, starting: s.starting })),
    },
    streams,
    animation: config.animation !== false,
    scene,
    weatherEntity,
    markOut: config.mark_out === true,
    markOutEntity,
    calendar,
    upcoming,
    note: config.note?.trim() || undefined,
    links: (config.links ?? []).filter((l) => l && typeof l.url === "string" && /^https?:\/\//.test(l.url)),
  };
}

/** Minutes after midnight from "HH:MM" or Home Assistant's "HH:MM:SS". */
export function parseTime(value: string, field: string): number {
  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(String(value).trim());
  const hours = match ? Number(match[1]) : NaN;
  const minutes = match ? Number(match[2]) : NaN;
  if (!(hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60)) {
    throw new Error(`${field} must be a 24-hour time such as 07:00.`);
  }
  return hours * 60 + minutes;
}

function streamFrom(s: StreamConfig, index: number): Stream {
  if (!s || typeof s.name !== "string" || !s.name.trim()) throw new Error(`Stream ${index + 1} needs a name.`);
  const name = s.name.trim();
  const kind = s.kind ?? guessKind(name);
  if (!KINDS.includes(kind)) throw new Error(`${name}: kind must be one of ${KINDS.join(", ")}.`);
  const every = s.every ?? 1;
  if (!Number.isInteger(every) || every < 1 || every > 8) throw new Error(`${name}: every must be a whole number of weeks from 1 to 8.`);
  if (every > 1 && !isDateKey(s.starting)) {
    throw new Error(`${name}: with every: ${every}, set starting to the date of one of its pickups, such as 2027-01-08.`);
  }
  return {
    name,
    kind,
    color: s.color?.trim() || defaultColor(name, kind),
    symbol: s.symbol ?? guessSymbol(name),
    every,
    starting: every > 1 ? s.starting : undefined,
  };
}

interface HolidaySettings {
  keys: HolidayKey[];
  extra: Holiday[];
  delay: DelayRule;
  observed: boolean;
}

function holidaysFrom(value: HolidayPreset | HolidayConfig | undefined): HolidaySettings {
  const config: HolidayConfig = typeof value === "string" ? { preset: value } : (value ?? {});
  const preset = config.preset ?? "us";
  if (!(preset in PRESETS)) throw new Error(`holidays preset must be one of ${Object.keys(PRESETS).join(", ")}.`);
  const delay = config.delay ?? "week";
  if (!DELAYS.includes(delay)) throw new Error(`holidays delay must be one of ${DELAYS.join(", ")}.`);

  for (const key of config.skip ?? []) if (!isHolidayKey(key)) throw new Error(`Unknown holiday "${key}" in skip. ${knownKeys()}`);
  const keys = PRESETS[preset].filter((k) => !config.skip?.includes(k));
  const extra: Holiday[] = [];
  for (const item of config.add ?? []) {
    if (typeof item === "string") {
      if (!isHolidayKey(item)) throw new Error(`Unknown holiday "${item}" in add. ${knownKeys()}`);
      if (!keys.includes(item)) keys.push(item);
    } else if (item && isDateKey(item.date)) {
      extra.push({ date: item.date, name: item.name?.trim() || "Holiday" });
    } else {
      throw new Error("Each added holiday needs a date in the form YYYY-MM-DD and a name.");
    }
  }
  return { keys, extra, delay, observed: config.observed === true };
}

function knownKeys(): string {
  return `Known holidays: ${Object.keys(HOLIDAYS).join(", ")}.`;
}

export function guessKind(name: string): StreamKind {
  return /bag/i.test(name) ? "bags" : "cart";
}

function guessSymbol(name: string): StreamSymbol {
  if (/recycl/i.test(name)) return "recycle";
  if (/compost|yard|organic|food|green|garden/i.test(name)) return "leaf";
  return "none";
}

export function defaultColor(name: string, kind: StreamKind): string {
  if (/recycl/i.test(name)) return "#1e88e5";
  if (/compost|yard|organic|food|green|garden/i.test(name)) return "#43a047";
  return kind === "bags" ? "#37474f" : "#546e7a";
}
