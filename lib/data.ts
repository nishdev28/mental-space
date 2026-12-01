import type { Slot } from "./types";

export const WORKING_DAYS = [1, 2, 3, 4, 5] as const;
export const DAY_START = "09:00";
export const DAY_END = "17:00";
export const SLOT_MINUTES = 30;
export const LEAD_TIME_HOURS = 2;
export const DAYS_AHEAD = 10;
export const TIMEZONE = "Asia/Kolkata";

const IST_OFFSET_MINUTES = 330;

function istParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { year: value("year"), month: value("month"), day: value("day"), hour: value("hour"), minute: value("minute"), second: value("second") };
}

export function toDateKey(date: Date): string {
  const parts = istParts(date);
  return `${parts.year}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

function dateKeyToParts(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return { year, month, day };
}

function weekday(dateKey: string): number {
  const { year, month, day } = dateKeyToParts(dateKey);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function addCalendarDays(dateKey: string, days: number): string {
  const { year, month, day } = dateKeyToParts(dateKey);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function minutesFromTime(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function istTimestamp(dateKey: string, hour: number, minute: number): number {
  const { year, month, day } = dateKeyToParts(dateKey);
  const utcHour = hour - Math.floor(IST_OFFSET_MINUTES / 60);
  const utcMinute = minute - (IST_OFFSET_MINUTES % 60);
  return Date.UTC(year, month - 1, day, utcHour, utcMinute);
}

function pseudoRandomIndex(dateKey: string, index: number): number {
  let hash = 2166136261;
  const text = `${dateKey}-${index}`;
  for (let position = 0; position < text.length; position += 1) {
    hash ^= text.charCodeAt(position);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

export function generateSlots(dateKey: string, now = new Date()): Slot[] {
  if (!WORKING_DAYS.includes(weekday(dateKey) as (typeof WORKING_DAYS)[number])) return [];

  const slots: Slot[] = [];
  const startMinutes = minutesFromTime(DAY_START);
  const endMinutes = minutesFromTime(DAY_END);
  const nowEpoch = now.getTime();
  const leadEpoch = LEAD_TIME_HOURS * 60 * 60 * 1000;
  const todayKey = toDateKey(now);

  for (let minutes = startMinutes; minutes < endMinutes; minutes += SLOT_MINUTES) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const startEpoch = istTimestamp(dateKey, hour, minute);

    if (dateKey === todayKey && startEpoch < nowEpoch + leadEpoch) continue;

    const endEpoch = istTimestamp(dateKey, hour, minute + SLOT_MINUTES);
    const slotPosition = (minutes - startMinutes) / SLOT_MINUTES;
    const slotIndex = pseudoRandomIndex(dateKey, slotPosition);
    const booked = slotIndex % 7 === 0 || pseudoRandomIndex(dateKey, slotPosition + 31) % 11 === 0;

    slots.push({
      start: new Date(startEpoch).toISOString(),
      end: new Date(endEpoch).toISOString(),
      available: !booked,
    });
  }

  return slots;
}

export function getNextWeekdays(now = new Date()): string[] {
  const todayKey = toDateKey(now);
  let cursor = todayKey;

  if (generateSlots(todayKey, now).length === 0) cursor = addCalendarDays(todayKey, 1);

  const dates: string[] = [];
  while (dates.length < DAYS_AHEAD) {
    if (WORKING_DAYS.includes(weekday(cursor) as (typeof WORKING_DAYS)[number])) dates.push(cursor);
    cursor = addCalendarDays(cursor, 1);
  }
  return dates;
}

export function formatDateKey(dateKey: string, style: "strip" | "full" = "strip"): string {
  const { year, month, day } = dateKeyToParts(dateKey);
  const date = new Date(Date.UTC(year, month - 1, day, 12));
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    weekday: style === "full" ? "long" : "short",
    day: "numeric",
    month: style === "full" ? "long" : "short",
    ...(style === "full" ? { year: "numeric" as const } : {}),
  }).format(date);
}

export function formatSlotTime(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .replace(/am/i, "AM")
    .replace(/pm/i, "PM");
}
