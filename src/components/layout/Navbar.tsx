"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ReserveButton } from "@/components/reservation/ReservationProvider";
import type { Copy } from "@/content/en/copy";

type Props = { name: string; copy: Copy["nav"]; homePath: string };

export function Navbar({ name, copy, homePath }: Props) {
  // Plain "#menu" on the home page, "/#menu" everywhere else.
  const base = usePathname() === homePath ? "" : homePath;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = [
    { href: `${base}#menu`, label: copy.menu },
    { href: `${base}#story`, label: copy.story },
    { href: `${base}#visit`, label: copy.visit },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-linen">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {copy.skip}
      </a>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href={base || "#content"} aria-label={`${name}, ${copy.home}`} className="text-xl font-semibold tracking-tight">
          {name}
        </a>
        <nav aria-label={copy.label} className="hidden gap-9 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="py-2 text-[0.9375rem] font-medium decoration-terracotta decoration-2 underline-offset-8 hover:underline">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ReserveButton className="inline-flex min-h-11 items-center rounded-control bg-terracotta px-5 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-terracotta-deep">
            {copy.reserve}
          </ReserveButton>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.close : copy.open}
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-control md:hidden"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label={copy.label} hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-linen px-5 pb-4 md:hidden">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-t border-line py-4 text-lg font-semibold">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
