import { MediaSlot } from "@/components/ui/MediaSlot";
import type { Copy } from "@/content/en/copy";

export function Story({ copy, photoAlt }: { copy: Copy["story"]; photoAlt: string }) {
  return (
    <section id="story" aria-labelledby="story-title" className="bg-espresso text-ivory">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 py-14 sm:px-8 md:gap-14 md:py-28 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <MediaSlot slot="story" alt={photoAlt} sizes="(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw" className="rounded-card" />
        <div>
          <h2 id="story-title" className="text-title">
            {copy.title} <span className="text-terracotta-light">{copy.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-lg text-lead font-medium">{copy.body}</p>
        </div>
      </div>
    </section>
  );
}
