"use client";

import { Check, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LOCALE_COOKIE, localeMeta, locales, switchLocalePath, type Locale } from "@/i18n/config";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ locale, label, tone = "light" }: { locale: Locale; label: string; tone?: "light" | "dark" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${localeMeta[locale].label}`}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors ${
          tone === "light" ? "text-white hover:bg-white/10" : "text-ink hover:bg-brand-50"
        }`}
      >
        <Globe className="size-4" aria-hidden />
        {localeMeta[locale].short}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute end-0 top-12 z-50 min-w-44 overflow-hidden rounded-xl border border-line bg-white p-1.5 text-ink shadow-lift"
          >
            {locales.map((l) => (
              <li key={l}>
                <Link
                  href={switchLocalePath(pathname, l)}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === locale ? "true" : undefined}
                  onClick={() => {
                    rememberLocale(l);
                    setOpen(false);
                  }}
                  className="flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm hover:bg-brand-50"
                >
                  <span>{localeMeta[l].label}</span>
                  {l === locale ? <Check className="size-4 text-brand-500" aria-hidden /> : <span className="text-xs text-muted">{localeMeta[l].short}</span>}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
