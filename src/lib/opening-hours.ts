import { site } from "@/config/site";
import type { ClockTime, OpeningHours, Weekday } from "@/types";

export function toMinutes(time: ClockTime): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function toClock(minutes: number): ClockTime {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  return `${hours}:${String(minutes % 60).padStart(2, "0")}` as ClockTime;
}

/** Weekday of an ISO date (YYYY-MM-DD), independent of the server's time zone. */
export function weekdayOf(isoDate: string): Weekday {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay() as Weekday;
}

/** Today's date and time at the cafe, wherever the visitor or server is. */
export function cafeNow(now = new Date()): { date: string; minutes: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timeZone,
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(now).map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Bookable times on a date. Empty when closed or when no slots are left today. */
export function bookingSlots(isoDate: string, now = new Date()): ClockTime[] {
  const hours = site.hours[weekdayOf(isoDate)];
  const current = cafeNow(now);
  if (!hours || isoDate < current.date) return [];

  const last = toMinutes(hours.close) - site.booking.lastSlotBeforeCloseMinutes;
  const slots: ClockTime[] = [];
  for (let t = toMinutes(hours.open); t <= last; t += site.booking.slotMinutes) {
    if (isoDate > current.date || t > current.minutes) slots.push(toClock(t));
  }
  return slots;
}

export type HoursGroup = { from: Weekday; to: Weekday; hours: OpeningHours[Weekday] };

/** Joins neighbouring days with the same hours, Monday first. */
export function groupedHours(openingHours: OpeningHours = site.hours): HoursGroup[] {
  const week: Weekday[] = [1, 2, 3, 4, 5, 6, 0];
  const groups: HoursGroup[] = [];
  for (const day of week) {
    const hours = openingHours[day];
    const last = groups.at(-1);
    if (last && last.hours?.open === hours?.open && last.hours?.close === hours?.close) last.to = day;
    else groups.push({ from: day, to: day, hours });
  }
  return groups;
}

export function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
