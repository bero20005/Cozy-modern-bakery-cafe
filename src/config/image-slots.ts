import type { ImageSlot } from "@/types";
import { menuItems } from "@/content/menu-items";

const portrait = { width: 1200, height: 1500 };
const square = { width: 800, height: 800 };

/**
 * Every photo on the site. Drop a file with the matching name into
 * public/images and it replaces the neutral placeholder.
 */
export const imageSlots: Record<string, ImageSlot> = {
  hero: { file: "hero.jpg", width: 1600, height: 2000 },
  story: { file: "story.jpg", width: 2000, height: 1333 },
  "og-image": { file: "og-image.jpg", width: 1200, height: 630 },
  ...Object.fromEntries(
    menuItems
      .filter((item) => item.signature)
      .map((item) => [`signature-${item.id}`, { file: `signature-${item.id}.jpg`, ...portrait }]),
  ),
  ...Object.fromEntries(
    menuItems.map((item) => [`menu-${item.id}`, { file: `menu/${item.id}.jpg`, ...square }]),
  ),
};
