"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import type { Copy } from "@/content/en/copy";

const ReservationForm = dynamic(() => import("./ReservationForm").then((module) => module.ReservationForm), {
  ssr: false,
  loading: () => <div className="h-96" aria-busy="true" />,
});

const OpenReservation = createContext<() => void>(() => {});

type Props = { children: ReactNode; copy: Copy["reservation"]; locale: string; privacyPath: string };

/** Holds the one booking drawer that every "Reserve" button opens. */
export function ReservationProvider({ children, copy, locale, privacyPath }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visit, setVisit] = useState(0);

  function open() {
    // A new key gives a fresh form with today's available times.
    setVisit((count) => count + 1);
    const root = document.documentElement;
    root.style.setProperty("--scrollbar-width", `${window.innerWidth - root.clientWidth}px`);
    dialog.current?.showModal();
  }
  const close = () => dialog.current?.close();

  return (
    <OpenReservation value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="reservation-title"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-none translate-x-full overflow-y-auto overscroll-contain bg-white text-ink transition-[translate,display,overlay] duration-300 ease-out transition-discrete backdrop:bg-ink/60 open:translate-x-0 motion-reduce:transition-none sm:max-w-md starting:open:translate-x-full"
      >
        <div className="flex min-h-full flex-col px-5 py-5 sm:px-8 sm:py-7">
          <div className="flex items-center justify-between gap-4">
            <h2 id="reservation-title" className="text-2xl font-semibold tracking-tight">{copy.title}</h2>
            <button type="button" onClick={close} aria-label={copy.close} className="-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-control hover:bg-linen">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          {visit > 0 && <ReservationForm key={visit} copy={copy} locale={locale} privacyPath={privacyPath} />}
        </div>
      </dialog>
    </OpenReservation>
  );
}

export function ReserveButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  const open = useContext(OpenReservation);
  return (
    <button type="button" aria-haspopup="dialog" onClick={open} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
