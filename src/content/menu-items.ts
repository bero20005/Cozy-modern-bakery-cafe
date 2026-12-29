import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = ["bread", "pastry", "cakes", "coffee", "brunch"];

/** Sample data. Names and descriptions live in content/<locale>/menu.ts. */
export const menuItems: MenuItem[] = [
  { id: "country-sourdough", category: "bread", priceCents: 680, vegan: true, allergens: ["A"], bakedAt: "07:30", signature: true },
  { id: "seeded-rye", category: "bread", priceCents: 620, vegan: true, allergens: ["A"], bakedAt: "09:00" },
  { id: "butter-croissant", category: "pastry", priceCents: 320, vegan: false, allergens: ["A", "C", "G"], bakedAt: "08:00" },
  { id: "cardamom-bun", category: "pastry", priceCents: 390, vegan: false, allergens: ["A", "C", "G"], bakedAt: "11:00", signature: true },
  { id: "burnt-honey-cake", category: "cakes", priceCents: 560, vegan: false, allergens: ["A", "C", "G"], bakedAt: "13:00", signature: true },
  { id: "chocolate-olive-oil-cake", category: "cakes", priceCents: 520, vegan: true, allergens: ["A", "F"], bakedAt: "14:30" },
  { id: "flat-white", category: "coffee", priceCents: 410, vegan: false, allergens: ["G"] },
  { id: "oat-cortado", category: "coffee", priceCents: 390, vegan: true, allergens: ["A"] },
  { id: "baked-eggs-toast", category: "brunch", priceCents: 1150, vegan: false, allergens: ["A", "C"] },
  { id: "mushroom-toast", category: "brunch", priceCents: 1080, vegan: true, allergens: ["A", "F"] },
];
