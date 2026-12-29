import { site } from "@/config/site";
import { cafeNow, toMinutes, weekdayOf } from "@/lib/opening-hours";
import type { ClockTime, Weekday } from "@/types";

const WARM_MINUTES = 90;

export type Bake = { name: string; bakedAt: ClockTime };

export type OvenStatus =
  | { kind: "warm" | "next" | "rested"; name: string; time: ClockTime }
  | { kind: "closed"; weekday: Weekday; today: boolean; time: ClockTime };

/** What the hero line should say at a given moment, in the cafe's time zone. */
export function ovenStatus(bakes: Bake[], now = new Date()): OvenStatus | null {
  const { date, minutes } = cafeNow(now);
  const weekday = weekdayOf(date);
  const hours = site.hours[weekday];

  if (!hours || minutes < toMinutes(hours.open) || minutes >= toMinutes(hours.close)) {
    for (let ahead = 0; ahead <= 7; ahead++) {
      const day = ((weekday + ahead) % 7) as Weekday;
      const next = site.hours[day];
      if (next && (ahead > 0 || minutes < toMinutes(next.open))) {
        return { kind: "closed", weekday: day, today: ahead === 0, time: next.open };
      }
    }
    return null;
  }

  const sorted = [...bakes].sort((a, b) => toMinutes(a.bakedAt) - toMinutes(b.bakedAt));
  const latest = sorted.findLast((bake) => toMinutes(bake.bakedAt) <= minutes);
  const upcoming = sorted.find((bake) => toMinutes(bake.bakedAt) > minutes);

  if (latest && minutes - toMinutes(latest.bakedAt) < WARM_MINUTES) {
    return { kind: "warm", name: latest.name, time: latest.bakedAt };
  }
  if (upcoming) return { kind: "next", name: upcoming.name, time: upcoming.bakedAt };
  return latest ? { kind: "rested", name: latest.name, time: latest.bakedAt } : null;
}
