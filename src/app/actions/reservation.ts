"use server";

import { deliverReservation } from "@/lib/deliver-reservation";
import { validateReservation, type Reservation, type ReservationErrors } from "@/lib/reservation";

export type ReservationResult =
  | { status: "demo" | "sent"; reservation: Reservation }
  | { status: "invalid"; errors: ReservationErrors }
  | { status: "failed" };

export async function reserveTable(input: unknown): Promise<ReservationResult> {
  // Hidden field that people never see. Only automated spam fills it in.
  if ((input as { website?: unknown } | null)?.website) return { status: "failed" };

  const result = validateReservation(input);
  if (!result.ok) return { status: "invalid", errors: result.errors };

  try {
    return { status: await deliverReservation(result.data), reservation: result.data };
  } catch (error) {
    console.error("Booking could not be delivered:", error);
    return { status: "failed" };
  }
}
