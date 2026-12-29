import { MediaSlot } from "@/components/ui/MediaSlot";
import { formatPrice } from "@/lib/format";
import type { MenuItem, MenuItemText } from "@/types";

type Props = { title: string; items: MenuItem[]; text: Record<string, MenuItemText> };

export function Signature({ title, items, text }: Props) {
  return (
    <section aria-labelledby="signature-title" className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24">
        <h2 id="signature-title" className="text-title">{title}</h2>
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {items.map((item) => (
            <li key={item.id} className="grid grid-cols-[7rem_1fr] items-center gap-4 rounded-card border border-edge bg-white p-3 md:block md:p-4">
              <MediaSlot slot={`signature-${item.id}`} alt={text[item.id].name} sizes="(min-width: 1152px) 320px, (min-width: 768px) 30vw, 112px" className="rounded-control" />
              <div className="md:px-1 md:pb-2 md:pt-5">
                <h3 className="text-lg font-semibold leading-snug">{text[item.id].name}</h3>
                <p className="mt-1 text-sm font-medium text-muted">{text[item.id].description}</p>
                <p className="mt-3 text-lg font-semibold tabular-nums">{formatPrice(item.priceCents)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
