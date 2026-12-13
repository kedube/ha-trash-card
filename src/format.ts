import { parseKey, type DateKey } from "./dates";
import type { HomeAssistant } from "./types";

/** Formats dates and times in the language and clock style set in the user's Home Assistant profile. */
export class Formatter {
  readonly language: string;
  private readonly hour12: boolean | undefined;
  private readonly cache = new Map<string, Intl.DateTimeFormat>();

  constructor(hass?: HomeAssistant) {
    this.language = hass?.locale?.language ?? hass?.language ?? navigator.language ?? "en";
    const format = hass?.locale?.time_format;
    this.hour12 = format === "12" ? true : format === "24" ? false : undefined;
  }

  /** "Friday, December 18" */
  longDate(key: DateKey): string {
    return this.date(key, { weekday: "long", month: "long", day: "numeric" });
  }

  /** "Fri, Dec 18" */
  shortDate(key: DateKey): string {
    return this.date(key, { weekday: "short", month: "short", day: "numeric" });
  }

  /** "Saturday" */
  weekdayName(key: DateKey): string {
    return this.date(key, { weekday: "long" });
  }

  /** "Sat" */
  weekdayShort(key: DateKey): string {
    return this.date(key, { weekday: "short" });
  }

  /** "Dec" */
  monthShort(key: DateKey): string {
    return this.date(key, { month: "short" });
  }

  /** "December 2026" */
  monthYear(key: DateKey): string {
    return this.date(key, { month: "long", year: "numeric" });
  }

  /** "7:00 AM" or "07:00", for minutes after midnight. */
  time(minutes: number): string {
    const instant = new Date(Date.UTC(2000, 0, 1, Math.floor(minutes / 60), minutes % 60));
    return this.get({ hour: "numeric", minute: "2-digit", hour12: this.hour12 }).format(instant);
  }

  /** "2 h 10 min", "45 min" */
  duration(minutes: number): string {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `${m} min`;
    return m === 0 ? `${h} h` : `${h} h ${m} min`;
  }

  private date(key: DateKey, options: Intl.DateTimeFormatOptions): string {
    const { year, month, day } = parseKey(key);
    // Noon UTC formatted in UTC keeps the calendar date whatever the browser's zone.
    return this.get(options).format(new Date(Date.UTC(year, month - 1, day, 12)));
  }

  private get(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
    const id = JSON.stringify(options);
    let f = this.cache.get(id);
    if (!f) {
      f = new Intl.DateTimeFormat(this.language, { ...options, timeZone: "UTC" });
      this.cache.set(id, f);
    }
    return f;
  }
}
