import type { AllergenCode, MenuCategory, MenuItemText } from "@/types";

export const categoryNames: Record<MenuCategory, string> = {
  bread: "Bread",
  pastry: "Pastry",
  cakes: "Cakes",
  coffee: "Coffee",
  brunch: "Brunch",
};

export const allergenNames: Record<AllergenCode, string> = {
  A: "Cereals containing gluten",
  B: "Crustaceans",
  C: "Eggs",
  D: "Fish",
  E: "Peanuts",
  F: "Soy",
  G: "Milk",
  H: "Tree nuts",
  L: "Celery",
  M: "Mustard",
  N: "Sesame",
  O: "Sulphites",
  P: "Lupin",
  R: "Molluscs",
};

export const menuText: Record<string, MenuItemText> = {
  "country-sourdough": { name: "Country sourdough", description: "24-hour dough, dark crust" },
  "seeded-rye": { name: "Seeded rye", description: "Sunflower, pumpkin, linseed" },
  "butter-croissant": { name: "Butter croissant", description: "Three days, many layers" },
  "cardamom-bun": { name: "Cardamom bun", description: "Knotted, brushed with syrup" },
  "burnt-honey-cake": { name: "Burnt honey cake", description: "Soft layers, sour cream" },
  "chocolate-olive-oil-cake": { name: "Chocolate olive oil cake", description: "Dense, with sea salt" },
  "flat-white": { name: "Flat white", description: "Double shot, silky milk" },
  "oat-cortado": { name: "Oat cortado", description: "Short and strong" },
  "baked-eggs-toast": { name: "Baked eggs and toast", description: "Tomato, herbs, sourdough" },
  "mushroom-toast": { name: "Mushroom toast", description: "Miso, thyme, seeded rye" },
};
