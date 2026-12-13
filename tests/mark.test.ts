import { describe, expect, it } from "vitest";
import { isBackIn, isOut, markFromEntity } from "../src/mark";

const at = (s: string) => new Date(`${s}:00`);
const OUT_BY = 7 * 60;

describe("marking it out", () => {
  it("counts a mark from the day before pickup on", () => {
    expect(isOut({ on: true, changed: at("2026-12-10T18:00") }, "2026-12-11")).toBe(true);
    expect(isOut({ on: true, changed: at("2026-12-10T00:00") }, "2026-12-11")).toBe(true);
    expect(isOut({ on: true, changed: at("2026-12-11T06:30") }, "2026-12-11")).toBe(true);
  });

  it("ignores a mark left over from last week, or one switched off", () => {
    expect(isOut({ on: true, changed: at("2026-12-04T18:00") }, "2026-12-11")).toBe(false);
    expect(isOut({ on: true, changed: at("2026-12-09T23:59") }, "2026-12-11")).toBe(false);
    expect(isOut({ on: false, changed: at("2026-12-10T18:00") }, "2026-12-11")).toBe(false);
    expect(isOut(undefined, "2026-12-11")).toBe(false);
  });

  it("counts things back in only after pickup", () => {
    expect(isBackIn({ on: false, changed: at("2026-12-11T16:00") }, "2026-12-11", OUT_BY)).toBe(true);
    expect(isBackIn({ on: false, changed: at("2026-12-11T06:00") }, "2026-12-11", OUT_BY)).toBe(false);
    expect(isBackIn({ on: true, changed: at("2026-12-11T16:00") }, "2026-12-11", OUT_BY)).toBe(false);
  });

  it("reads an input_boolean", () => {
    const mark = markFromEntity({ entity_id: "input_boolean.trash_out", state: "on", attributes: {}, last_changed: "2026-12-10T23:00:00Z" });
    expect(mark?.on).toBe(true);
    expect(mark?.changed.toISOString()).toBe("2026-12-10T23:00:00.000Z");
    expect(markFromEntity({ entity_id: "input_boolean.trash_out", state: "unavailable", attributes: {} })).toBeUndefined();
  });
});
