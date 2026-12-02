import type { Metadata } from "next";
import { localeMeta, locales, type Locale } from "@/i18n/config";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://skyblissindia.com").replace(/\/$/, "");

/** Page metadata with canonical, hreflang alternates and Open Graph. `path` excludes the locale, e.g. "/services". */
export function pageMetadata(locale: Locale, path: string, title: string, description: string, image = "/images/gallery/tanker-leaving-port.jpg"): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`]));
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: `${siteUrl}/${locale}${path}`, languages: { ...languages, "x-default": `${siteUrl}/en${path}` } },
    openGraph: {
      type: "website",
      siteName: "Sky Bliss Shipping Agency",
      title,
      description,
      url: `${siteUrl}/${locale}${path}`,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [{ url: image, width: 1200, height: 800, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
