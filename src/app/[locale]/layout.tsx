import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter, Manrope, Vazirmatn } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CursorEffects, MotionProvider, TiltEffects } from "@/components/motion";
import { serviceSlugs } from "@/content/company";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import "../globals.css";

const latin = Inter({ subsets: ["latin"], variable: "--font-latin", display: "swap" });
const latinHeading = Manrope({ subsets: ["latin"], variable: "--font-latin-heading", display: "swap", weight: ["600", "700", "800"] });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", weight: ["400", "500", "600", "700"], preload: false });
const persian = Vazirmatn({ subsets: ["arabic"], variable: "--font-persian", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#001763", width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return pageMetadata(locale, "", dict.meta.home.title, dict.meta.home.description);
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const serviceTitles = Object.fromEntries(serviceSlugs.map((s) => [s, dict.services[s].title])) as Record<(typeof serviceSlugs)[number], string>;

  return (
    <html lang={locale} dir={localeMeta[locale].dir} className={`${latin.variable} ${latinHeading.variable} ${arabic.variable} ${persian.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-white px-4 py-2 font-semibold text-brand-700 focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {dict.nav.skipToContent}
        </a>
        <MotionProvider>
          <TiltEffects />
          <CursorEffects />
          <div className="scroll-progress" aria-hidden />
          <Header locale={locale} nav={dict.nav} serviceTitles={serviceTitles} />
          <main id="main">{children}</main>
          <Footer locale={locale} dict={dict} />
        </MotionProvider>
      </body>
    </html>
  );
}
