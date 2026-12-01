import { describe, expect, it } from "vitest";
import { generateSlots, getNextWeekdays, formatSlotTime } from "../data";

const futureNow = new Date("2026-11-29T03:30:00.000Z"); // Sunday, 09:00 IST

describe("slot generator", () => {
  it("skips Saturday and Sunday", () => {
    expect(generateSlots("2026-12-05", futureNow)).toEqual([]);
    expect(generateSlots("2026-12-06", futureNow)).toEqual([]);

    const weekdays = getNextWeekdays(futureNow);
    expect(weekdays.every((date) => {
      const day = new Date(`${date}T12:00:00Z`).getUTCDay();
      return day >= 1 && day <= 5;
    })).toBe(true);
  });

  it("generates 16 slots on a full weekday", () => {
    const slots = generateSlots("2026-12-04", futureNow);
    expect(slots).toHaveLength(16);
  });

  it("hides past slots for today", () => {
    const now = new Date("2026-12-01T04:30:00.000Z"); // 10:00 IST
    const slots = generateSlots("2026-12-01", now);
    expect(slots.every((slot) => new Date(slot.start).getTime() >= now.getTime())).toBe(true);
  });

  it("applies the two-hour lead time today", () => {
    const now = new Date("2026-12-01T06:30:00.000Z"); // 12:00 IST
    const slots = generateSlots("2026-12-01", now);
    const cutoff = now.getTime() + 2 * 60 * 60 * 1000;
    expect(slots.length).toBeGreaterThan(0);
    expect(slots.every((slot) => new Date(slot.start).getTime() >= cutoff)).toBe(true);
    expect(new Date(slots[0].start).getTime()).toBe(cutoff);
    expect(formatSlotTime(slots[0].start)).toMatch(/AM|PM/);
  });
});
