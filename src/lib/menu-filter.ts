import { menuCategories } from "@/content/menu-items";
import type { MenuCategory, MenuItem } from "@/types";

export type MenuFilter = { category: MenuCategory | null; vegan: boolean };

/** Reads a filter from the address bar. Unknown values fall back to the full menu. */
export function parseFilter(search: string): MenuFilter {
  const params = new URLSearchParams(search);
  const category = menuCategories.find((name) => name === params.get("category")) ?? null;
  return { category, vegan: params.get("vegan") === "1" };
}

/** Writes the filter back and keeps unrelated parameters such as campaign tags. */
export function filterToSearch({ category, vegan }: MenuFilter, currentSearch = ""): string {
  const params = new URLSearchParams(currentSearch);
  if (category) params.set("category", category);
  else params.delete("category");
  if (vegan) params.set("vegan", "1");
  else params.delete("vegan");
  const search = params.toString();
  return search ? `?${search}` : "";
}

export function filterItems<T extends Pick<MenuItem, "category" | "vegan">>(items: T[], filter: MenuFilter): T[] {
  return items.filter(
    (item) => (!filter.category || item.category === filter.category) && (!filter.vegan || item.vegan),
  );
}
