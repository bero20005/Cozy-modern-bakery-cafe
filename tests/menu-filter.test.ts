import { describe, expect, it } from "vitest";
import { menuItems } from "@/content/menu-items";
import { filterItems, filterToSearch, parseFilter } from "@/lib/menu-filter";

describe("menu filter", () => {
  it("combines category and vegan", () => {
    const ids = filterItems(menuItems, { category: "cakes", vegan: true }).map((item) => item.id);
    expect(ids).toEqual(["chocolate-olive-oil-cake"]);
    expect(filterItems(menuItems, { category: null, vegan: false })).toHaveLength(menuItems.length);
  });
  it("survives a round trip through the address bar", () => {
    const filter = { category: "coffee", vegan: true } as const;
    expect(parseFilter(filterToSearch(filter))).toEqual(filter);
  });
  it("ignores unknown values and keeps other parameters", () => {
    expect(parseFilter("?category=pizza&vegan=yes")).toEqual({ category: null, vegan: false });
    expect(filterToSearch({ category: null, vegan: false }, "?utm_source=x&category=bread")).toBe("?utm_source=x");
  });
});
