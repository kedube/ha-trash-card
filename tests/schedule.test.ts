import { describe, expect, it } from "vitest";
import { settingsFrom } from "../src/config";
import { isShifted, pickupsBetween, pickupsFrom, statusAt, type ScheduleRules } from "../src/schedule";
import type { TrashCardConfig } from "../src/types";

/** A Friday route in Massachusetts that moves to Saturday after a weekday holiday, like Gloucester's. */
const FRIDAY_MA: TrashCardConfig = {
  type: "custom:trash-pickup-card",
  day: "friday",
  out_by: "07:00",
  remind_at: "17:00",
  streams: [
    { name: "Trash", kind: "bags", color: "#7b1fa2" },
    { name: "Recycling", kind: "cart" },
  ],
  holidays: { preset: "us_ma" },
};

const rules = (config: Partial<TrashCardConfig> = {}): ScheduleRules => settingsFrom({ ...FRIDAY_MA, ...config }).rules;

/**
 * Every Saturday pickup from 2026 to 2028 under that rule, as the Home Assistant template
 * this card replaces worked them out. Every other week's pickup stays on Friday.
 */
const SATURDAY_PICKUPS: Array<[string, string]> = [
  ["2026-01-03", "New Year's Day"],
  ["2026-01-24", "Martin Luther King Jr. Day"],
  ["2026-02-21", "Washington's Birthday"],
  ["2026-04-25", "Patriots' Day"],
  ["2026-05-30", "Memorial Day"],
  ["2026-06-20", "Juneteenth"],
  ["2026-09-12", "Labor Day"],
  ["2026-10-17", "Columbus Day"],
  ["2026-11-14", "Veterans Day"],
  ["2026-11-28", "Thanksgiving Day"],
  ["2026-12-26", "Christmas Day"],
  ["2027-01-02", "New Year's Day"],
  ["2027-01-23", "Martin Luther King Jr. Day"],
  ["2027-02-20", "Washington's Birthday"],
  ["2027-04-24", "Patriots' Day"],
  ["2027-06-05", "Memorial Day"],
  ["2027-09-11", "Labor Day"],
  ["2027-10-16", "Columbus Day"],
  ["2027-11-13", "Veterans Day"],
  ["2027-11-27", "Thanksgiving Day"],
  ["2028-01-22", "Martin Luther King Jr. Day"],
  ["2028-02-26", "Washington's Birthday"],
  ["2028-04-22", "Patriots' Day"],
  ["2028-06-03", "Memorial Day"],
  ["2028-06-24", "Juneteenth"],
  ["2028-07-08", "Independence Day"],
  ["2028-09-09", "Labor Day"],
  ["2028-10-14", "Columbus Day"],
  ["2028-11-25", "Thanksgiving Day"],
  ["2028-12-30", "Christmas Day"],
];

/** A local time, as the browser would see it. */
const at = (iso: string) => new Date(`${iso}:00`);

describe("weekly pickups with holiday delays", () => {
  const all = pickupsBetween(rules(), "2026-01-02", "2028-12-30");

  it("has one pickup a week", () => {
    expect(all).toHaveLength(157);
  });

  it("moves exactly the weeks the old template moved, to the same Saturdays", () => {
    expect(all.filter(isShifted).map((p) => [p.date, p.holiday?.name])).toEqual(SATURDAY_PICKUPS);
  });

  it("keeps every other pickup on Friday", () => {
    for (const p of all.filter((p) => !isShifted(p))) expect(new Date(`${p.date}T12:00Z`).getUTCDay()).toBe(5);
  });

  it("collects both streams every week", () => {
    expect(all.every((p) => p.streams.join() === "0,1")).toBe(true);
  });
});

describe("holiday options", () => {
  it("ignores weekend holidays unless asked to use the observed weekday", () => {
    // July 4, 2027 is a Sunday, observed on Monday July 5.
    expect(pickupsFrom(rules(), "2027-07-05", 1)[0].date).toBe("2027-07-09");
    const observed = pickupsFrom(rules({ holidays: { preset: "us_ma", observed: true } }), "2027-07-05", 1)[0];
    expect(observed.date).toBe("2027-07-10");
    expect(observed.holiday).toMatchObject({ date: "2027-07-05", name: "Independence Day", observed: true });
  });

  it("can count Saturday holidays observed on the Friday before", () => {
    // Christmas 2027 is a Saturday, observed on Friday December 24.
    const observed = rules({ holidays: { preset: "us", observed: true } });
    expect(pickupsFrom(observed, "2027-12-24", 1)[0].date).toBe("2027-12-25");
    // New Year's Day 2028 is a Saturday, observed on Friday December 31, 2027.
    expect(pickupsFrom(observed, "2027-12-31", 1)[0].holiday?.date).toBe("2027-12-31");
  });

  it("delay: day only moves pickup when the holiday is pickup day itself", () => {
    const sameDay = rules({ holidays: { preset: "us_ma", delay: "day" } });
    // Thanksgiving is a Thursday, so a Friday route stays put …
    expect(pickupsFrom(sameDay, "2026-11-27", 1)[0].date).toBe("2026-11-27");
    // … but Christmas 2026 is a Friday.
    expect(pickupsFrom(sameDay, "2026-12-25", 1)[0].date).toBe("2026-12-26");
  });

  it("delay: none never moves pickup", () => {
    expect(pickupsFrom(rules({ holidays: { delay: "none" } }), "2026-12-25", 1)[0].date).toBe("2026-12-25");
  });

  it("skips and adds holidays", () => {
    const custom = rules({
      holidays: { preset: "us_ma", skip: ["columbus_day"], add: ["day_after_thanksgiving", { date: "2027-03-17", name: "Evacuation Day" }] },
    });
    expect(pickupsFrom(custom, "2026-10-16", 1)[0].date).toBe("2026-10-16");
    expect(pickupsFrom(custom, "2027-03-19", 1)[0]).toMatchObject({ date: "2027-03-20", holiday: { name: "Evacuation Day" } });
  });

  it("checks the holidays of the year before for a pickup week that starts in December", () => {
    // Friday January 1, 2027 is New Year's Day; the week began Monday December 28, 2026.
    expect(pickupsFrom(rules(), "2027-01-01", 1)[0].date).toBe("2027-01-02");
  });
});

describe("streams on other rotations", () => {
  const biweekly = rules({
    streams: [
      { name: "Trash", kind: "bags" },
      { name: "Recycling", kind: "cart", every: 2, starting: "2026-12-11" },
    ],
  });

  it("collects an every-2-weeks stream on alternate pickups", () => {
    const next = pickupsFrom(biweekly, "2026-12-11", 4);
    expect(next.map((p) => [p.date, p.streams.join()])).toEqual([
      ["2026-12-11", "0,1"],
      ["2026-12-18", "0"],
      ["2026-12-26", "0,1"],
      ["2027-01-02", "0"],
    ]);
  });

  it("finds the rotation from any date in a pickup week", () => {
    const fromMonday = rules({ streams: [{ name: "Recycling", every: 2, starting: "2026-12-07" }] });
    expect(pickupsFrom(fromMonday, "2026-12-08", 2).map((p) => p.date)).toEqual(["2026-12-11", "2026-12-26"]);
  });

  it("skips weeks with nothing to collect", () => {
    const only = rules({ streams: [{ name: "Yard waste", every: 2, starting: "2026-12-18" }] });
    expect(pickupsFrom(only, "2026-12-11", 2).map((p) => p.date)).toEqual(["2026-12-18", "2027-01-02"]);
  });
});

describe("status through a pickup week", () => {
  const r = rules();

  it("counts down earlier in the week", () => {
    expect(statusAt(r, at("2026-12-07T09:00"))).toMatchObject({ phase: "later", daysUntil: 4, next: { date: "2026-12-11" } });
  });

  it("says tomorrow the day before, until the reminder time", () => {
    expect(statusAt(r, at("2026-12-10T16:59"))).toMatchObject({ phase: "tomorrow", daysUntil: 1 });
  });

  it("says to put things out from the reminder time", () => {
    expect(statusAt(r, at("2026-12-10T17:00"))).toMatchObject({ phase: "tonight", daysUntil: 1 });
  });

  it("is pickup morning until the out-by time", () => {
    expect(statusAt(r, at("2026-12-11T06:59"))).toMatchObject({ phase: "morning", daysUntil: 0, minutesUntil: 1 });
  });

  it("moves on to next week once the out-by time passes", () => {
    const s = statusAt(r, at("2026-12-11T21:00"));
    expect(s).toMatchObject({ phase: "collected", collected: { date: "2026-12-11" }, next: { date: "2026-12-18" }, daysUntil: 7 });
  });

  it("follows a holiday week to Saturday", () => {
    expect(statusAt(r, at("2026-12-24T19:00"))).toMatchObject({ phase: "later", daysUntil: 2, next: { date: "2026-12-26" } });
    expect(statusAt(r, at("2026-12-25T18:00"))).toMatchObject({ phase: "tonight", next: { date: "2026-12-26", holiday: { name: "Christmas Day" } } });
  });

  it("counts whole days across a daylight saving change", () => {
    // Clocks went forward on Sunday March 14, 2027.
    expect(statusAt(r, at("2027-03-12T08:00"))).toMatchObject({ phase: "collected", daysUntil: 7, next: { date: "2027-03-19" } });
  });
});
