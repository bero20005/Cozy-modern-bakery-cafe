import { MediaSlot } from "@/components/ui/MediaSlot";
import { menuCategories } from "@/content/menu-items";
import type { Copy } from "@/content/en/copy";
import { formatPrice } from "@/lib/format";
import type { AllergenCode, MenuCategory, MenuItem, MenuItemText } from "@/types";
import { MenuExplorer, type MenuRow } from "./MenuExplorer";

type Props = {
  copy: Copy["menu"];
  items: MenuItem[];
  text: Record<string, MenuItemText>;
  categoryNames: Record<MenuCategory, string>;
  allergenNames: Record<AllergenCode, string>;
  locale: string;
};

/** Prepares the menu on the server. Photos are passed ready-made into the interactive part. */
export function MenuSection({ copy, items, text, categoryNames, allergenNames, locale }: Props) {
  const rows: MenuRow[] = items.map((item) => ({
    id: item.id,
    category: item.category,
    vegan: item.vegan,
    allergens: item.allergens,
    price: formatPrice(item.priceCents),
    ...text[item.id],
    photo: <MediaSlot slot={`menu-${item.id}`} alt="" sizes="80px" className="w-16 rounded-control sm:w-20" />,
  }));
  const usedAllergens = [...new Set(items.flatMap((item) => item.allergens))].sort();

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24">
        <MenuExplorer
          copy={copy}
          rows={rows}
          categories={menuCategories.map((id) => ({ id, name: categoryNames[id] }))}
          allergens={usedAllergens.map((code) => ({ code, name: allergenNames[code] }))}
          locale={locale}
        />
      </div>
    </section>
  );
}
