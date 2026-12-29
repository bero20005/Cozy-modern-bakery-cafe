import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ReservationProvider } from "@/components/reservation/ReservationProvider";
import { site } from "@/config/site";
import { copy } from "@/content/en/copy";
import { manrope } from "@/lib/fonts";
import { bakeryJsonLd, toJsonLdString } from "@/lib/structured-data";
import "@/app/globals.css";

const { title, description } = copy.seo;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  robots: site.demo ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { type: "website", siteName: site.name, title, description, url: "/", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#f3efea" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <ReservationProvider copy={copy.reservation} locale="en-GB" privacyPath="/privacy">
          <Navbar name={site.name} copy={copy.nav} homePath="/" />
          <main id="content" className="flex flex-1 flex-col">{children}</main>
          <Footer copy={copy.footer} privacyPath="/privacy" />
        </ReservationProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLdString(bakeryJsonLd(description)) }}
        />
      </body>
    </html>
  );
}
