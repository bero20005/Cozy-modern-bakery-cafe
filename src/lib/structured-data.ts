import { site } from "@/config/site";
import type { Weekday } from "@/types";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Business details for search engines (schema.org). */
export function bakeryJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Bakery", "CafeOrCoffeeShop"],
    name: site.name,
    description,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    priceRange: site.priceRange,
    hasMenu: `${site.url}/#menu`,
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    openingHoursSpecification: dayNames.flatMap((day, index) => {
      const hours = site.hours[index as Weekday];
      return hours
        ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: day, opens: hours.open, closes: hours.close }]
        : [];
    }),
  };
}

/** Escapes "<" so content can never close the script tag early. */
export function toJsonLdString(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
