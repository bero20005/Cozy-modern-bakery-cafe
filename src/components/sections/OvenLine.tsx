"use client";

import { useSyncExternalStore } from "react";
import type { Copy } from "@/content/en/copy";
import { weekdayName } from "@/lib/format";
import { ovenStatus, type Bake } from "@/lib/oven";

const MINUTE = 60_000;

function everyMinute(onChange: () => void) {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
}

type Props = { bakes: Bake[]; copy: Copy["oven"]; locale: string };

/** The page is static, so the time is only read in the visitor's browser. */
export function OvenLine({ bakes, copy, locale }: Props) {
  const minute = useSyncExternalStore(everyMinute, () => Math.floor(Date.now() / MINUTE), () => null);
  const status = minute === null ? null : ovenStatus(bakes, new Date(minute * MINUTE));

  if (!status) return <p className="min-h-6" />;

  const { label, text } = copy[status.kind];
  let day = "";
  if (status.kind === "closed") {
    day = status.today ? copy.today : weekdayName(status.weekday, locale);
  }
  const message = text
    .replace("{item}", status.kind === "closed" ? "" : status.name)
    .replace("{time}", status.time)
    .replace("{day}", day);

  return (
    <p className="min-h-6 text-[0.9375rem] font-medium text-muted">
      <span className="mr-2 font-semibold text-terracotta-deep">{label}</span>
      {message}
    </p>
  );
}
