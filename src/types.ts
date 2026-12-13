import type { HolidayKey, HolidayPreset } from "./holidays";
import type { DelayRule } from "./schedule";

export type Weekday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

/** How something is put out, which sets how the scene draws it. */
export type StreamKind = "bags" | "cart" | "crate";

export type StreamSymbol = "recycle" | "leaf" | "none";

export interface StreamConfig {
  name: string;
  kind?: StreamKind;
  /** Any CSS colour. */
  color?: string;
  symbol?: StreamSymbol;
  /** Collected every this many weeks; 1 by default. */
  every?: number;
  /** For every 2 or more: a date in a week this stream is collected, YYYY-MM-DD. */
  starting?: string;
}

export interface HolidayConfig {
  preset?: HolidayPreset;
  /** Holidays from the preset that don't affect pickup. */
  skip?: HolidayKey[];
  /** Holidays to add, by key or as a date and name. */
  add?: Array<HolidayKey | { date: string; name: string }>;
  delay?: DelayRule;
  /** Count the weekday a weekend holiday is observed on: Saturday → Friday, Sunday → Monday. */
  observed?: boolean;
}

export type CalendarMode = "collapsed" | "open" | "hidden";

/** How the street scene is drawn: rendered in 3D with WebGL, or the lighter drawing. */
export type SceneMode = "3d" | "drawn";

export interface LinkConfig {
  name: string;
  url: string;
}

export interface TrashCardConfig {
  type: string;
  title?: string;
  day?: Weekday;
  /** HH:MM, 24-hour. */
  out_by?: string;
  /** HH:MM, 24-hour, on the evening before pickup. */
  remind_at?: string;
  streams?: StreamConfig[];
  holidays?: HolidayPreset | HolidayConfig;
  animation?: boolean;
  scene?: SceneMode;
  /** The weather entity the scene's sky follows; the first one in the house by default, or none. */
  weather_entity?: string;
  /** Show a button to mark everything as out at the curb, and back in after pickup. */
  mark_out?: boolean;
  /** An input_boolean that remembers it for every device; without one, each browser remembers its own. */
  mark_out_entity?: string;
  calendar?: CalendarMode;
  /** How many later pickups to list; 0 hides the list. */
  upcoming?: number;
  note?: string;
  links?: LinkConfig[];
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language?: string;
  locale?: {
    language?: string;
    time_format?: "language" | "system" | "12" | "24";
    first_weekday?: "language" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
  };
  themes?: { darkMode?: boolean };
  config?: { time_zone?: string; latitude?: number; longitude?: number };
  callService?: (domain: string, service: string, data?: Record<string, unknown>) => Promise<unknown>;
}
