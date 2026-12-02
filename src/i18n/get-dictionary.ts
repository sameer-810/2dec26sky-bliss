import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
  fa: () => import("./dictionaries/fa").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
