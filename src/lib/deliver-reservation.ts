import { site } from "@/config/site";
import type { Reservation } from "@/lib/reservation";

/** Sends a booking to the cafe. Throws when it cannot, so guests never see a false confirmation. */
export async function deliverReservation(reservation: Reservation): Promise<"demo" | "sent"> {
  if (site.demo) return "demo";

  const url = process.env.RESERVATION_WEBHOOK_URL;
  if (!url) throw new Error("RESERVATION_WEBHOOK_URL is not set. See .env.example.");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cafe: site.name, ...reservation }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Booking webhook answered with status ${response.status}.`);
  return "sent";
}
