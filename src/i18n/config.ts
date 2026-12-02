export const locales = ["en", "ar", "fa"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeMeta: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl"; ogLocale: string }> = {
  en: { label: "English", short: "EN", dir: "ltr", ogLocale: "en_IN" },
  ar: { label: "العربية", short: "AR", dir: "rtl", ogLocale: "ar_AE" },
  fa: { label: "فارسی", short: "FA", dir: "rtl", ogLocale: "fa_IR" },
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Swap the locale segment of a pathname, keeping the rest of the route. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = locale;
  else parts.splice(1, 0, locale);
  return parts.join("/") || `/${locale}`;
}
