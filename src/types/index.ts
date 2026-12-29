export type Locale = "en" | "ka";

export type MenuCategory = "bread" | "pastry" | "cakes" | "coffee" | "brunch";

/** Letter codes used on Austrian menus for the 14 EU allergens. */
export type AllergenCode =
  | "A" | "B" | "C" | "D" | "E" | "F" | "G"
  | "H" | "L" | "M" | "N" | "O" | "P" | "R";

/** 24-hour local time, for example "07:30". */
export type ClockTime = `${number}:${number}`;

export type ImageSlot = {
  /** Path inside public/images. */
  file: string;
  width: number;
  height: number;
};

/** Facts that are the same in every language. */
export type MenuItem = {
  id: string;
  category: MenuCategory;
  priceCents: number;
  vegan: boolean;
  allergens: AllergenCode[];
  /** When it leaves the oven. Omit for items made to order. */
  bakedAt?: ClockTime;
  signature?: boolean;
};

export type MenuItemText = { name: string; description: string };

/** Index follows Date.getDay(): 0 is Sunday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type OpeningHours = Record<Weekday, { open: ClockTime; close: ClockTime } | null>;
