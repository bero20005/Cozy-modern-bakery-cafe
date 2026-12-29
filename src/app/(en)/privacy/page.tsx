import type { Metadata } from "next";
import { site } from "@/config/site";
import { legal } from "@/content/en/legal";

export const metadata: Metadata = {
  title: legal.metaTitle,
  description: legal.metaDescription,
  alternates: { canonical: "/privacy" },
  openGraph: { title: legal.metaTitle, description: legal.metaDescription, url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-24">
      <h1 className="text-title">{legal.title}</h1>
      {site.demo && (
        <p className="mt-6 max-w-2xl rounded-card border border-edge bg-stone p-5 font-semibold">{legal.notice}</p>
      )}
      <div className="mt-10 max-w-2xl space-y-10 md:mt-12">
        {legal.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted font-medium">{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
