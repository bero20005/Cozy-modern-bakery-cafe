import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { imageSlots } from "@/config/image-slots";
import { copy } from "@/content/en/copy";
import { menuText } from "@/content/en/menu";
import { menuCategories, menuItems } from "@/content/menu-items";
import { bookingSlots } from "@/lib/opening-hours";

describe("menu", () => {
  it("has unique items with text, a photo slot and a used category", () => {
    expect(new Set(menuItems.map((i) => i.id)).size).toBe(menuItems.length);
    expect(Object.keys(menuText).sort()).toEqual(menuItems.map((i) => i.id).sort());
    for (const item of menuItems) expect(imageSlots[`menu-${item.id}`]).toBeDefined();
    for (const c of menuCategories) expect(menuItems.some((i) => i.category === c)).toBe(true);
  });
  it("never marks an item with animal allergens as vegan", () => {
    const animal = ["B", "C", "D", "G", "R"];
    for (const item of menuItems.filter((i) => i.vegan))
      expect(item.allergens.filter((a) => animal.includes(a))).toEqual([]);
  });
  it("has signature items, each with its own photo slot", () => {
    const signature = menuItems.filter((i) => i.signature);
    expect(signature.length).toBeGreaterThan(0);
    for (const item of signature) expect(imageSlots[`signature-${item.id}`]).toBeDefined();
  });
});

describe("photo checklist", () => {
  it("lists every photo slot with its size", () => {
    const checklist = readFileSync("IMAGE_SLOTS.md", "utf8");
    for (const { file, width, height } of Object.values(imageSlots)) {
      const line = checklist.split("\n").find((row) => row.includes(`\`${file}\``) && row.startsWith("|"));
      expect(line, file).toContain(`${width} × ${height}`);
    }
  });
});

describe("booking slots", () => {
  const now = new Date("2026-12-29T09:10:00Z"); // Tuesday 10:10 in Vienna
  it("is empty on Mondays and past dates", () => {
    expect(bookingSlots("2027-01-04", now)).toEqual([]);
    expect(bookingSlots("2026-12-27", now)).toEqual([]);
  });
  it("starts after the current cafe time today", () => {
    expect(bookingSlots("2026-12-29", now)[0]).toBe("10:30");
  });
  it("follows weekend hours", () => {
    const slots = bookingSlots("2027-01-02", now);
    expect([slots[0], slots.at(-1)]).toEqual(["08:00", "16:00"]);
  });
});

describe("SEO", () => {
  it("fits typical search result lengths", () => {
    expect(copy.seo.title.length).toBeLessThanOrEqual(60);
    expect(copy.seo.description.length).toBeLessThanOrEqual(155);
  });
});

describe("theme contrast", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  const luminance = (token: string) => {
    const hex = css.match(new RegExp(`--color-${token}: #([0-9a-f]{6})`))![1];
    const [r, g, b] = [0, 2, 4].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  it.each([
    ["ink", "linen"], ["ink", "sand"], ["ink", "white"], ["muted", "linen"], ["muted", "white"],
    ["muted", "stone"], ["white", "ink"], ["white", "terracotta"], ["terracotta-deep", "linen"],
    ["ivory", "espresso"], ["terracotta-light", "espresso"], ["ivory", "ink"], ["error", "white"],
  ])("%s on %s passes WCAG AA", (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    expect((hi + 0.05) / (lo + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});
