"use client";

import { useEffect } from "react";
import { buttonStyles } from "@/components/ui/button-styles";
import { errorCopy } from "@/content/en/error";

/** Shown inside the normal page frame when something breaks unexpectedly. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <section className="flex flex-1 items-center bg-linen">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-5 py-20 sm:px-8">
        <h1 className="text-display">{errorCopy.title}</h1>
        <p className="mt-6 max-w-md text-balance text-lead font-medium text-muted">{errorCopy.body}</p>
        <button type="button" onClick={() => retry()} className={`${buttonStyles.primary} mt-9 cursor-pointer`}>
          {errorCopy.action}
        </button>
      </div>
    </section>
  );
}
