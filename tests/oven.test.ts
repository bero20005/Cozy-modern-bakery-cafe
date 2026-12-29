import { describe, expect, it } from "vitest";
import { ovenStatus, type Bake } from "@/lib/oven";

const bakes: Bake[] = [
  { name: "Cake", bakedAt: "13:00" },
  { name: "Sourdough", bakedAt: "07:30" },
];
// Vienna is one hour ahead of UTC in winter.
const at = (iso: string) => ovenStatus(bakes, new Date(`${iso}:00Z`));

describe("oven line", () => {
  it("shows a bake as warm for 90 minutes", () => {
    expect(at("2026-12-29T07:59")).toEqual({ kind: "warm", name: "Sourdough", time: "07:30" });
    expect(at("2026-12-29T08:00")).toEqual({ kind: "next", name: "Cake", time: "13:00" });
  });
  it("shows the last bake late in the day", () => {
    expect(at("2026-12-29T15:00")).toEqual({ kind: "rested", name: "Cake", time: "13:00" });
  });
  it("points to the next opening when closed", () => {
    expect(at("2026-12-29T04:00")).toMatchObject({ kind: "closed", today: true, time: "07:00" });
    expect(at("2026-12-27T18:00")).toMatchObject({ kind: "closed", weekday: 2, today: false, time: "07:00" });
  });
});
