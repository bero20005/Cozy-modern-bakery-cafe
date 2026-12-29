import { site } from "@/config/site";
import type { Weekday } from "@/types";

export function formatPrice(cents: number, locale = "en-IE"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency: site.currency }).format(cents / 100);
}

export function weekdayName(weekday: Weekday, locale: string): string {
  // 4 January 1970 was a Sunday, so adding the weekday gives its name.
  const sample = new Date(Date.UTC(1970, 0, 4 + weekday));
  return new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(sample);
}

export function formatDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${isoDate}T00:00:00Z`));
}
