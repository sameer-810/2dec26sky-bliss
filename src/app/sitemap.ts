import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/content/company";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/seo";

const paths = ["", "/about", "/services", "/gallery", "/contact", ...serviceSlugs.map((s) => `/services/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/services/") ? 0.7 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])) },
    })),
  );
}
