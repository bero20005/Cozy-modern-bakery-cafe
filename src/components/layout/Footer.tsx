import { site } from "@/config/site";
import type { Copy } from "@/content/en/copy";

export function Footer({ copy, privacyPath }: { copy: Copy["footer"]; privacyPath: string }) {
  const link = "inline-flex min-h-11 items-center decoration-terracotta-light decoration-2 underline-offset-4 hover:underline focus-visible:outline-terracotta-light";
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-xl font-semibold tracking-tight">{site.name}</p>
        <div className="flex flex-col font-medium sm:flex-row sm:flex-wrap sm:gap-x-8">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={link}>{copy.instagram}</a>
          <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
          <a href={privacyPath} className={link}>{copy.privacy}</a>
        </div>
      </div>
    </footer>
  );
}
