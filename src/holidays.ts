import { dateKey, nthWeekday, parseKey, weekday, addDays, type DateKey } from "./dates";

export type HolidayKey =
  | "new_years_day"
  | "mlk_day"
  | "washingtons_birthday"
  | "patriots_day"
  | "memorial_day"
  | "juneteenth"
  | "independence_day"
  | "labor_day"
  | "columbus_day"
  | "veterans_day"
  | "thanksgiving"
  | "day_after_thanksgiving"
  | "christmas_eve"
  | "christmas_day"
  | "new_years_eve";

export type HolidayPreset = "us" | "us_ma" | "none";

export interface Holiday {
  date: DateKey;
  name: string;
  key?: HolidayKey;
  /** True for the weekday a weekend holiday is observed on. */
  observed?: boolean;
}

interface HolidayRule {
  name: string;
  date: (year: number) => DateKey;
  /** Fixed-date holidays that fall on a weekend are observed on the nearest weekday. */
  fixed?: boolean;
}

const MON = 1;
const THU = 4;

export const HOLIDAYS: Record<HolidayKey, HolidayRule> = {
  new_years_day: { name: "New Year's Day", date: (y) => dateKey(y, 1, 1), fixed: true },
  mlk_day: { name: "Martin Luther King Jr. Day", date: (y) => nthWeekday(y, 1, MON, 3) },
  washingtons_birthday: { name: "Washington's Birthday", date: (y) => nthWeekday(y, 2, MON, 3) },
  patriots_day: { name: "Patriots' Day", date: (y) => nthWeekday(y, 4, MON, 3) },
  memorial_day: { name: "Memorial Day", date: (y) => nthWeekday(y, 5, MON, -1) },
  juneteenth: { name: "Juneteenth", date: (y) => dateKey(y, 6, 19), fixed: true },
  independence_day: { name: "Independence Day", date: (y) => dateKey(y, 7, 4), fixed: true },
  labor_day: { name: "Labor Day", date: (y) => nthWeekday(y, 9, MON, 1) },
  columbus_day: { name: "Columbus Day", date: (y) => nthWeekday(y, 10, MON, 2) },
  veterans_day: { name: "Veterans Day", date: (y) => dateKey(y, 11, 11), fixed: true },
  thanksgiving: { name: "Thanksgiving Day", date: (y) => nthWeekday(y, 11, THU, 4) },
  day_after_thanksgiving: { name: "Day after Thanksgiving", date: (y) => addDays(nthWeekday(y, 11, THU, 4), 1) },
  christmas_eve: { name: "Christmas Eve", date: (y) => dateKey(y, 12, 24) },
  christmas_day: { name: "Christmas Day", date: (y) => dateKey(y, 12, 25), fixed: true },
  new_years_eve: { name: "New Year's Eve", date: (y) => dateKey(y, 12, 31) },
};

const FEDERAL: HolidayKey[] = [
  "new_years_day",
  "mlk_day",
  "washingtons_birthday",
  "memorial_day",
  "juneteenth",
  "independence_day",
  "labor_day",
  "columbus_day",
  "veterans_day",
  "thanksgiving",
  "christmas_day",
];

export const PRESETS: Record<HolidayPreset, HolidayKey[]> = {
  us: FEDERAL,
  // Massachusetts adds Patriots' Day, the third Monday of April.
  us_ma: [...FEDERAL.slice(0, 3), "patriots_day", ...FEDERAL.slice(3)],
  none: [],
};

export function isHolidayKey(value: unknown): value is HolidayKey {
  return typeof value === "string" && value in HOLIDAYS;
}

export interface HolidaySource {
  keys: HolidayKey[];
  extra: Holiday[];
  /** Also count the weekday a weekend holiday is observed on (Saturday → Friday, Sunday → Monday). */
  observed: boolean;
}

/** Holidays between two dates, inclusive, sorted by date. */
export function holidaysBetween(source: HolidaySource, from: DateKey, to: DateKey): Holiday[] {
  const first = parseKey(from).year;
  const last = parseKey(to).year;
  const found: Holiday[] = [];
  // A year's observed New Year's Day can fall on December 31 of the year before.
  for (let year = first; year <= last + 1; year++) {
    for (const h of holidaysOfYear(source, year)) if (h.date >= from && h.date <= to) found.push(h);
  }
  for (const h of source.extra) if (h.date >= from && h.date <= to) found.push(h);
  return found.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

const cache = new Map<string, Holiday[]>();

function holidaysOfYear(source: HolidaySource, year: number): Holiday[] {
  const id = `${year}|${source.observed}|${source.keys.join(",")}`;
  const hit = cache.get(id);
  if (hit) return hit;
  const list: Holiday[] = [];
  for (const key of source.keys) {
    const rule = HOLIDAYS[key];
    const date = rule.date(year);
    list.push({ date, name: rule.name, key });
    if (source.observed && rule.fixed) {
      const wd = weekday(date);
      if (wd === 6) list.push({ date: addDays(date, -1), name: rule.name, key, observed: true });
      if (wd === 0) list.push({ date: addDays(date, 1), name: rule.name, key, observed: true });
    }
  }
  cache.set(id, list);
  return list;
}
