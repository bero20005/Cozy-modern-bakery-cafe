import { z } from "zod";
import { site } from "@/config/site";
import { addDays, bookingSlots, cafeNow, weekdayOf } from "@/lib/opening-hours";

export type ReservationField = "date" | "time" | "guests" | "name" | "email";

export type ReservationError =
  | "date_missing" | "date_closed" | "date_past" | "date_far" | "date_full"
  | "time" | "guests" | "name" | "email";

export type ReservationErrors = Partial<Record<ReservationField, ReservationError>>;

const shape = z.object({
  date: z.iso.date("date_missing"),
  time: z.string("time").max(5, "time"),
  guests: z.coerce.number("guests").int("guests").min(1, "guests").max(site.booking.maxGuests, "guests"),
  name: z.string("name").trim().min(1, "name").max(100, "name"),
  email: z.email("email").max(200, "email"),
});

export type Reservation = z.infer<typeof shape>;

/** Why a date cannot be booked, or null when it can. */
export function dateProblem(date: string, now = new Date()): ReservationError | null {
  if (!z.iso.date().safeParse(date).success) return "date_missing";
  const today = cafeNow(now).date;
  if (date < today) return "date_past";
  if (date > addDays(today, site.booking.maxDaysAhead)) return "date_far";
  if (!site.hours[weekdayOf(date)]) return "date_closed";
  return bookingSlots(date, now).length === 0 ? "date_full" : null;
}

/** The same rules run in the browser and again on the server. */
export function validateReservation(
  input: unknown,
  now = new Date(),
): { ok: true; data: Reservation } | { ok: false; errors: ReservationErrors } {
  const errors: ReservationErrors = {};
  const result = shape.safeParse(input);
  for (const issue of result.error?.issues ?? []) {
    errors[issue.path[0] as ReservationField] ??= issue.message as ReservationError;
  }

  const { date, time } = (input ?? {}) as Partial<Record<ReservationField, unknown>>;
  if (!errors.date && typeof date === "string") {
    const problem = dateProblem(date, now);
    if (problem) errors.date = problem;
    else if (!bookingSlots(date, now).some((slot) => slot === time)) errors.time = "time";
  }
  if (errors.date) delete errors.time;

  if (result.success && Object.keys(errors).length === 0) return { ok: true, data: result.data };
  return { ok: false, errors };
}

/** First day with a free time slot, used to prefill the form. */
export function firstBookableDate(now = new Date()): string {
  const { date } = cafeNow(now);
  for (let ahead = 0; ahead <= site.booking.maxDaysAhead; ahead++) {
    const candidate = addDays(date, ahead);
    if (bookingSlots(candidate, now).length > 0) return candidate;
  }
  return "";
}
