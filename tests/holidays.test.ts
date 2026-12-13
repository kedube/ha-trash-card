import { describe, expect, it } from "vitest";
import { addDays, dateKey, daysBetween, mondayOf, nthWeekday, weekday } from "../src/dates";
import { PRESETS, holidaysBetween } from "../src/holidays";

describe("dates", () => {
  it("works out weekdays", () => {
    expect(weekday("2026-12-11")).toBe(5);
    expect(weekday("1970-01-01")).toBe(4);
    expect(weekday("1969-12-28")).toBe(0);
  });

  it("adds days across months, years and leap days", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(daysBetween("2026-12-11", "2027-12-11")).toBe(365);
  });

  it("finds Mondays and nth weekdays", () => {
    expect(mondayOf("2027-01-01")).toBe("2026-12-28");
    expect(mondayOf("2026-12-13")).toBe("2026-12-07");
    expect(nthWeekday(2026, 11, 4, 4)).toBe("2026-11-26");
    expect(nthWeekday(2027, 5, 1, -1)).toBe("2027-05-31");
    expect(dateKey(2027, 13, 1)).toBe("2028-01-01");
  });
});

describe("holidays", () => {
  const ma = { keys: PRESETS.us_ma, extra: [], observed: false };

  it("lists the Massachusetts holidays of 2026", () => {
    expect(holidaysBetween(ma, "2026-01-01", "2026-12-31").map((h) => `${h.date} ${h.name}`)).toEqual([
      "2026-01-01 New Year's Day",
      "2026-01-19 Martin Luther King Jr. Day",
      "2026-02-16 Washington's Birthday",
      "2026-04-20 Patriots' Day",
      "2026-05-25 Memorial Day",
      "2026-06-19 Juneteenth",
      "2026-07-04 Independence Day",
      "2026-09-07 Labor Day",
      "2026-10-12 Columbus Day",
      "2026-11-11 Veterans Day",
      "2026-11-26 Thanksgiving Day",
      "2026-12-25 Christmas Day",
    ]);
  });

  it("leaves Patriots' Day out of the federal list", () => {
    expect(holidaysBetween({ ...ma, keys: PRESETS.us }, "2027-04-01", "2027-04-30")).toEqual([]);
  });

  it("adds the observed weekday for weekend holidays when asked", () => {
    const observed = holidaysBetween({ ...ma, observed: true }, "2027-12-20", "2028-01-03");
    expect(observed.map((h) => `${h.date}${h.observed ? " observed" : ""} ${h.name}`)).toEqual([
      "2027-12-24 observed Christmas Day",
      "2027-12-25 Christmas Day",
      "2027-12-31 observed New Year's Day",
      "2028-01-01 New Year's Day",
    ]);
  });
});
