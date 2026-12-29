import { ReserveButton } from "@/components/reservation/ReservationProvider";
import { buttonStyles } from "@/components/ui/button-styles";
import { MediaSlot } from "@/components/ui/MediaSlot";
import type { Copy } from "@/content/en/copy";
import type { Bake } from "@/lib/oven";
import { OvenLine } from "./OvenLine";

type Props = { copy: Copy["hero"]; oven: Copy["oven"]; photoAlt: string; bakes: Bake[]; locale: string };

export function Hero({ copy, oven, photoAlt, bakes, locale }: Props) {
  return (
    <section className="bg-linen">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:grid-cols-[1.15fr_1fr] md:gap-14 md:pb-24 md:pt-14 lg:gap-20">
        <div>
          <h1 className="text-display">{copy.title}</h1>
          <p className="mt-6 max-w-md text-balance text-lead font-medium text-muted">{copy.lead}</p>
          <div className="mb-8 mt-9 flex flex-wrap gap-3">
            <ReserveButton className={buttonStyles.primary}>{copy.primary}</ReserveButton>
            <a href="#menu" className={buttonStyles.secondary}>{copy.secondary}</a>
          </div>
          <OvenLine bakes={bakes} copy={oven} locale={locale} />
        </div>
        <MediaSlot slot="hero" alt={photoAlt} preload sizes="(min-width: 1152px) 470px, (min-width: 768px) 44vw, 100vw" className="rounded-card" />
      </div>
    </section>
  );
}
