import { addDays, daysBetween, localKey, minutesOfDay, mondayOf, nextWeekday, weekday, type DateKey } from "./dates";
import { holidaysBetween, type Holiday, type HolidaySource } from "./holidays";

/**
 * When a holiday delays pickup by a day:
 * - week: a holiday on any weekday from Monday up to and including pickup day (most US towns)
 * - day: only a holiday on pickup day itself
 * - none: holidays never move pickup
 */
export type DelayRule = "week" | "day" | "none";

export interface StreamRule {
  /** Pickup every this many weeks. */
  every: number;
  /** A date in a week with a pickup, which sets the rotation when every > 1. */
  starting?: DateKey;
}

export interface ScheduleRules {
  /** Regular pickup weekday, 0 for Sunday through 6 for Saturday. */
  day: number;
  /** Everything has to be at the curb by this time on pickup day, in minutes after midnight. */
  outBy: number;
  /** From this time on the evening before, the card says to put things out tonight. */
  remindAt: number;
  delay: DelayRule;
  holidays: HolidaySource;
  streams: StreamRule[];
}

export interface Pickup {
  /** The day the truck comes. */
  date: DateKey;
  /** The regular pickup day of that week; differs from date when a holiday moved it. */
  regular: DateKey;
  /** The holiday that moved this pickup. */
  holiday?: Holiday;
  /** Indexes of the streams collected, in the order they're configured. */
  streams: number[];
}

/**
 * - later: the next pickup is two or more days away
 * - tomorrow: pickup is tomorrow, and it's still before the evening reminder time
 * - tonight: pickup is tomorrow and it's evening, so it's time to put things out
 * - morning: pickup is today and the out-by time hasn't passed
 * - collected: pickup was this morning; the next one is a week or so away
 */
export type Phase = "later" | "tomorrow" | "tonight" | "morning" | "collected";

export interface Status {
  phase: Phase;
  /** The pickup to get ready for. After this morning's pickup, that's the following one. */
  next: Pickup;
  /** This morning's pickup, once its out-by time has passed. */
  collected?: Pickup;
  /** Calendar days from today to next.date. */
  daysUntil: number;
  /** Minutes until the next out-by time. */
  minutesUntil: number;
}

export function isShifted(pickup: Pickup): boolean {
  return pickup.date !== pickup.regular;
}

/** The pickup for the week of this regular pickup date, or null when no stream is collected that week. */
export function pickupFor(rules: ScheduleRules, regular: DateKey): Pickup | null {
  const streams = rules.streams.flatMap((s, i) => (collectsInWeek(s, regular) ? [i] : []));
  if (streams.length === 0) return null;
  const holiday = delayingHoliday(rules, regular);
  return { date: holiday ? addDays(regular, 1) : regular, regular, holiday, streams };
}

/** The next `count` pickups on or after a date. */
export function pickupsFrom(rules: ScheduleRules, from: DateKey, count: number): Pickup[] {
  // A pickup moved a day later belongs to the regular day before it.
  let regular = nextWeekday(addDays(from, -1), rules.day);
  const found: Pickup[] = [];
  // Every stream turns up within its own rotation, so a year of weeks is far more than needed.
  for (let guard = 0; found.length < count && guard < 520; guard++, regular = addDays(regular, 7)) {
    const pickup = pickupFor(rules, regular);
    if (pickup && pickup.date >= from) found.push(pickup);
  }
  return found;
}

/** Pickups whose date falls between two dates, inclusive. */
export function pickupsBetween(rules: ScheduleRules, from: DateKey, to: DateKey): Pickup[] {
  const found: Pickup[] = [];
  for (let regular = nextWeekday(addDays(from, -1), rules.day); regular <= to; regular = addDays(regular, 7)) {
    const pickup = pickupFor(rules, regular);
    if (pickup && pickup.date >= from && pickup.date <= to) found.push(pickup);
  }
  return found;
}

/** Where things stand at an instant, in the browser's time zone. */
export function statusAt(rules: ScheduleRules, now: Date): Status {
  const today = localKey(now);
  const minutes = minutesOfDay(now);
  const [first, second] = pickupsFrom(rules, today, 2);
  if (!first) throw new Error("No pickups found in the next ten years. Check the streams.");

  let phase: Phase;
  let next = first;
  let collected: Pickup | undefined;
  if (first.date === today) {
    if (minutes < rules.outBy) {
      phase = "morning";
    } else {
      phase = "collected";
      collected = first;
      next = second ?? first;
    }
  } else if (daysBetween(today, first.date) === 1) {
    phase = minutes >= rules.remindAt ? "tonight" : "tomorrow";
  } else {
    phase = "later";
  }

  const daysUntil = daysBetween(today, next.date);
  return { phase, next, collected, daysUntil, minutesUntil: daysUntil * 1440 + rules.outBy - minutes };
}

function collectsInWeek(stream: StreamRule, regular: DateKey): boolean {
  if (stream.every <= 1 || !stream.starting) return true;
  const weeks = Math.round(daysBetween(mondayOf(stream.starting), mondayOf(regular)) / 7);
  return ((weeks % stream.every) + stream.every) % stream.every === 0;
}

function delayingHoliday(rules: ScheduleRules, regular: DateKey): Holiday | undefined {
  if (rules.delay === "none") return undefined;
  // "week" looks from the Monday of the pickup week up to pickup day. For a weekday pickup a
  // weekend holiday falls outside that window; `observed` adds the weekday it's observed on instead.
  const from = rules.delay === "day" ? regular : addDays(regular, -((weekday(regular) + 6) % 7));
  return holidaysBetween(rules.holidays, from, regular)[0];
}
