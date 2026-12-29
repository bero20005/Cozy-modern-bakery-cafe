import type { OpeningHours } from "@/types";

const weekday = { open: "07:00", close: "18:00" } as const;
const weekend = { open: "08:00", close: "17:00" } as const;

/** Your own domain when set, otherwise the address Vercel gives the project. */
function siteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

/** Business facts. Change these first when adapting the template for a client. */
export const site = {
  name: "Ember & Crumb",
  /** While true, search engines are told not to index the site. */
  demo: true,
  url: siteUrl(),
  email: "hello@example.com",
  phone: "+43 1 000 00 00",
  instagram: "https://www.instagram.com/",
  /** Shown in the legal notice. Austrian businesses must publish these. */
  legal: {
    operator: "[Company or owner name]",
    register: "[Company register number and court]",
    vatId: "[VAT number]",
  },
  address: {
    street: "Example Street 12",
    postalCode: "1070",
    city: "Vienna",
    countryCode: "AT",
  },
  timeZone: "Europe/Vienna",
  currency: "EUR",
  priceRange: "€€",
  hours: {
    0: weekend,
    1: null,
    2: weekday,
    3: weekday,
    4: weekday,
    5: weekday,
    6: weekend,
  } satisfies OpeningHours as OpeningHours,
  booking: {
    maxGuests: 8,
    slotMinutes: 30,
    /** The last table is offered this long before closing. */
    lastSlotBeforeCloseMinutes: 60,
    maxDaysAhead: 60,
  },
} as const;
