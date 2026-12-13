/**
 * A calendar date with no time or time zone, written YYYY-MM-DD.
 *
 * Pickup rules are about dates ("every Friday", "the day after a holiday"), so the
 * schedule works in these and never in instants. Arithmetic runs on whole days since
 * 1970-01-01 in UTC, which keeps it clear of time zones and daylight saving.
 */
export type DateKey = string;

const MS_PER_DAY = 86_400_000;
const KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

export function dateKey(year: number, month: number, day: number): DateKey {
  return fromDayNumber(Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY));
}

export function isDateKey(value: unknown): value is DateKey {
  if (typeof value !== "string") return false;
  const match = KEY.exec(value);
  if (!match) return false;
  return fromDayNumber(toDayNumber(value)) === value;
}

export function parseKey(key: DateKey): { year: number; month: number; day: number } {
  const match = KEY.exec(key);
  if (!match) throw new Error(`"${key}" is not a date in the form YYYY-MM-DD.`);
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
}

/** Whole days since 1970-01-01. */
export function toDayNumber(key: DateKey): number {
  const { year, month, day } = parseKey(key);
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

export function fromDayNumber(days: number): DateKey {
  const d = new Date(days * MS_PER_DAY);
  return `${String(d.getUTCFullYear()).padStart(4, "0")}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function addDays(key: DateKey, days: number): DateKey {
  return fromDayNumber(toDayNumber(key) + days);
}

/** Days from a to b: positive when b is later. */
export function daysBetween(a: DateKey, b: DateKey): number {
  return toDayNumber(b) - toDayNumber(a);
}

/** 0 for Sunday through 6 for Saturday, like Date.getDay(). */
export function weekday(key: DateKey): number {
  // 1970-01-01 was a Thursday.
  return (((toDayNumber(key) + 4) % 7) + 7) % 7;
}

/** The Monday of the Monday–Sunday week that holds this date. */
export function mondayOf(key: DateKey): DateKey {
  return addDays(key, -((weekday(key) + 6) % 7));
}

/** The first date on or after this one that falls on the given weekday. */
export function nextWeekday(key: DateKey, day: number): DateKey {
  return addDays(key, (day - weekday(key) + 7) % 7);
}

/** The nth given weekday of a month, e.g. the 4th Thursday of November; n = -1 for the last one. */
export function nthWeekday(year: number, month: number, day: number, n: number): DateKey {
  if (n > 0) return addDays(nextWeekday(dateKey(year, month, 1), day), 7 * (n - 1));
  const last = dateKey(year, month + 1, 0);
  return addDays(last, -((weekday(last) - day + 7) % 7));
}

/** The calendar date of an instant in the browser's time zone. */
export function localKey(instant: Date): DateKey {
  return dateKey(instant.getFullYear(), instant.getMonth() + 1, instant.getDate());
}

/** Minutes since local midnight. */
export function minutesOfDay(instant: Date): number {
  return instant.getHours() * 60 + instant.getMinutes();
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}
