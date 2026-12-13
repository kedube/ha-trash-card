import { addDays, parseKey, type DateKey } from "./dates";
import type { HassEntity } from "./types";

/**
 * Whether everything is out at the curb, as someone marked it: on when they put it out, off when
 * they bring it back in, and when that last changed. Kept in an input_boolean helper, so every
 * device and any automation sees the same thing, or else in this browser.
 */
export interface Mark {
  on: boolean;
  changed: Date;
}

/** A mark made the day before pickup or later counts for that pickup; an older one is left over from last time. */
function windowStart(pickup: DateKey): Date {
  const { year, month, day } = parseKey(addDays(pickup, -1));
  return new Date(year, month - 1, day);
}

/** Marked as out for this pickup. */
export function isOut(mark: Mark | undefined, pickup: DateKey): boolean {
  return !!mark?.on && mark.changed >= windowStart(pickup);
}

/** Marked as back in since this pickup's out-by time. */
export function isBackIn(mark: Mark | undefined, pickup: DateKey, outBy: number): boolean {
  if (!mark || mark.on) return false;
  const { year, month, day } = parseKey(pickup);
  return mark.changed >= new Date(year, month - 1, day, Math.floor(outBy / 60), outBy % 60);
}

/** A mark from an input_boolean's state. */
export function markFromEntity(entity: HassEntity | undefined): Mark | undefined {
  if (!entity || (entity.state !== "on" && entity.state !== "off")) return undefined;
  const changed = new Date(entity.last_changed ?? entity.last_updated ?? 0);
  return { on: entity.state === "on", changed: Number.isNaN(changed.getTime()) ? new Date(0) : changed };
}

/** Marks kept in this browser, for a card set up without a helper. */
export const localMarks = {
  get(key: string): Mark | undefined {
    try {
      const raw = JSON.parse(localStorage.getItem(key) ?? "null") as { on?: unknown; changed?: unknown } | null;
      if (!raw || typeof raw.on !== "boolean" || typeof raw.changed !== "number") return undefined;
      return { on: raw.on, changed: new Date(raw.changed) };
    } catch {
      return undefined;
    }
  },
  set(key: string, mark: Mark): void {
    try {
      localStorage.setItem(key, JSON.stringify({ on: mark.on, changed: mark.changed.getTime() }));
    } catch {
      // Private browsing or storage turned off: the mark lasts until the page reloads.
    }
  },
};
