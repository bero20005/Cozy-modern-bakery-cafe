import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { copy } from "@/content/en/copy";

export const metadata: Metadata = { title: copy.notFound.metaTitle };

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center bg-linen">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-5 py-20 sm:px-8">
        <svg viewBox="0 0 64 32" aria-hidden="true" className="w-28 text-terracotta" fill="currentColor">
          <path d="M4 24C4 14 11 7 20 7c5 0 7 3 5 6s2 5 0 8 1 5-2 7H8c-2.200 0-4-1.800-4-4Z" />
          <circle cx="33" cy="26" r="2" /><circle cx="39" cy="21" r="1.300" /><circle cx="45" cy="27" r="1.600" /><circle cx="54" cy="26.500" r="1" />
        </svg>
        <h1 className="mt-8 text-display">{copy.notFound.title}</h1>
        <p className="mt-6 max-w-md text-balance text-lead font-medium text-muted">{copy.notFound.body}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className={buttonStyles.primary}>{copy.notFound.home}</Link>
          <Link href="/#menu" className={buttonStyles.secondary}>{copy.notFound.menu}</Link>
        </div>
      </div>
    </section>
  );
}
