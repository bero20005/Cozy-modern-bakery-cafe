import { ReserveButton } from "@/components/reservation/ReservationProvider";
import { buttonStyles } from "@/components/ui/button-styles";
import { site } from "@/config/site";
import type { Copy } from "@/content/en/copy";
import { weekdayName } from "@/lib/format";
import { groupedHours } from "@/lib/opening-hours";

export function Visit({ copy, locale }: { copy: Copy["visit"]; locale: string }) {
  const { street, postalCode, city } = site.address;
  const place = `${site.name}, ${street}, ${postalCode} ${city}`;
  const link = "underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta-deep";

  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24">
        <div className="grid gap-10 rounded-card border border-edge bg-stone p-6 sm:p-10 md:grid-cols-2 md:gap-14 lg:p-14">
          <div className="flex flex-col items-start">
            <h2 id="visit-title" className="text-title">{copy.title}</h2>
            <address className="mt-5 text-lead font-medium not-italic">
              {street}
              <br />
              {postalCode} {city}
            </address>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`} target="_blank" rel="noopener noreferrer" className={link}>
                {copy.directions}
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a>
            </p>
            <ReserveButton className={`${buttonStyles.accent} mt-8 min-h-14 w-full px-9 text-lg sm:w-auto md:mt-10`}>{copy.action}</ReserveButton>
          </div>
          <div>
            <h3 className="font-semibold">{copy.hours}</h3>
            <dl className="mt-3 divide-y divide-edge border-y border-edge">
              {groupedHours().map(({ from, to, hours }) => (
                <div key={from} className="flex flex-wrap justify-between gap-x-6 py-4 font-medium">
                  <dt>
                    {from === to
                      ? weekdayName(from, locale)
                      : ((to - from + 7) % 7 === 1 ? copy.pair : copy.range).replace("{from}", weekdayName(from, locale)).replace("{to}", weekdayName(to, locale))}
                  </dt>
                  <dd className="font-semibold tabular-nums">{hours ? `${hours.open}–${hours.close}` : copy.closed}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
