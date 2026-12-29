import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { imageSlots } from "@/config/image-slots";

type Props = {
  slot: string;
  alt: string;
  /** How wide the photo appears, so browsers download the right size. */
  sizes: string;
  /** Set on the main photo at the top of a page. */
  preload?: boolean;
  className?: string;
};

/** Photo guides show while developing, never on the live site. PHOTO_GUIDES=1 forces them on. */
const showGuides = process.env.NODE_ENV === "development" || process.env.PHOTO_GUIDES === "1";

/** The address changes with the photo, so a replaced file never shows the old, cached version. */
function photoUrl(file: string): string | null {
  const path = join(process.cwd(), "public", "images", file);
  if (!existsSync(path)) return null;
  const version = createHash("sha256").update(readFileSync(path)).digest("hex").slice(0, 8);
  return `/images/${file}?v=${version}`;
}

/** Shows public/images/<file> when it exists, otherwise a neutral placeholder of the same shape. */
export function MediaSlot({ slot, alt, sizes, preload, className = "" }: Props) {
  const image = imageSlots[slot];
  if (!image) throw new Error(`Unknown image slot "${slot}". Add it to src/config/image-slots.ts.`);

  const { file, width, height } = image;
  const photo = photoUrl(file);

  return (
    <div
      className={`@container relative overflow-hidden bg-placeholder ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {photo ? (
        <Image src={photo} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-control">
          <svg viewBox="0 0 32 32" className="w-6 @[10rem]:w-12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 20.500C5 14 10 9.500 16 9.500S27 14 27 20.500c0 1.400-1.100 2.500-2.500 2.500h-17A2.500 2.500 0 0 1 5 20.500ZM12 14l2 4M17 13l2 4" />
          </svg>
          {showGuides && (
            <div className="absolute inset-2.5 flex items-end justify-center rounded-md border-[1.5px] border-dashed border-control p-2">
              <span className="hidden text-center text-xs font-medium text-ink [overflow-wrap:anywhere] @[10rem]:inline">
                  images/{file}
                  <br />
                  {width} × {height}
                </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
