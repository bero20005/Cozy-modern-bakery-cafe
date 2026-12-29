import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Crawling stays allowed so search engines can read the noindex tag in demo mode. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
