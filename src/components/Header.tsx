"use client";

import { ChevronDown, Download, Mail, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { company, serviceSlugs, type ServiceSlug } from "@/content/company";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderProps = { locale: Locale; nav: Dictionary["nav"]; serviceTitles: Record<ServiceSlug, string> };

export function Header({ locale, nav, serviceTitles }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const base = `/${locale}`;
  const links = [
    { href: base, label: nav.home },
    { href: `${base}/about`, label: nav.about },
    { href: `${base}/services`, label: nav.services, children: true },
    { href: `${base}/gallery`, label: nav.gallery },
    { href: `${base}/contact`, label: nav.contact },
  ];
  const isActive = (href: string) => (href === base ? pathname === base : pathname.startsWith(href));
  const solid = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`hidden overflow-hidden bg-navy-950 text-xs text-white/75 transition-[max-height] duration-500 lg:block ${scrolled ? "max-h-0" : "max-h-10"}`}
      >
        <div className="container-page flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            {company.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex items-center gap-2 hover:text-white" dir="ltr">
                <Phone className="size-3.5" aria-hidden /> {p.display}
              </a>
            ))}
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="size-3.5" aria-hidden /> {company.email}
            </a>
          </div>
          <a href={company.brochure} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-medium text-accent-300 hover:text-white xl:hidden">
            <Download className="size-3.5" aria-hidden /> {nav.brochure}
          </a>
        </div>
      </div>

      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid ? "bg-white/95 shadow-[0_1px_0_var(--color-line),0_10px_30px_-20px_rgb(13_27_46/0.4)] backdrop-blur-md" : "bg-gradient-to-b from-navy-950/60 to-transparent"
        }`}
      >
        <nav aria-label={nav.mainNav} className="container-page flex h-18 items-center justify-between gap-6 lg:h-20">
          <Link href={base} className="relative block h-10 w-40 shrink-0 lg:h-12 lg:w-48" aria-label="Sky Bliss Shipping Agency">
            <Image src="/brand/sky-bliss-logo-white.png" alt="" fill priority sizes="192px" className={`object-contain object-left transition-opacity duration-500 rtl:object-right ${solid ? "opacity-0" : "opacity-100"}`} />
            <Image src="/brand/sky-bliss-logo.png" alt="" fill priority sizes="192px" className={`object-contain object-left transition-opacity duration-500 rtl:object-right ${solid ? "opacity-100" : "opacity-0"}`} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setServicesOpen(true)}
                onMouseLeave={() => link.children && setServicesOpen(false)}
              >
                <div className="flex items-center">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${solid ? "text-ink hover:text-brand-600" : "text-white hover:text-accent-300"}`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-400" transition={{ duration: 0.35 }} />
                    )}
                  </Link>
                  {link.children && (
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-label={nav.services}
                      onClick={() => setServicesOpen((v) => !v)}
                      className={`-ms-3 rounded-full p-1 ${solid ? "text-ink" : "text-white"}`}
                    >
                      <ChevronDown className={`size-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  )}
                </div>
                {link.children && (
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className="absolute start-0 top-full pt-3"
                      >
                        <ul className="grid w-[34rem] grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-2 shadow-lift">
                          {serviceSlugs.map((slug) => (
                            <li key={slug}>
                              <Link href={`${base}/services/${slug}`} className="block rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-brand-50 hover:text-brand-700">
                                {serviceTitles[slug]}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={company.brochure}
              target="_blank"
              rel="noopener"
              className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors xl:inline-flex ${
                solid ? "border-brand-500 text-brand-600 hover:bg-brand-50" : "border-accent-400 text-accent-300 hover:bg-white/10"
              }`}
            >
              <Download className="size-4" aria-hidden />
              {nav.brochure}
            </a>
            <LanguageSwitcher locale={locale} label={nav.language} tone={solid ? "dark" : "light"} />
            <Link
              href={`${base}/contact#enquiry`}
              className="hidden rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lift sm:inline-flex"
            >
              {nav.getQuote}
            </Link>
            <button
              type="button"
              className={`inline-flex size-10 items-center justify-center rounded-full lg:hidden ${solid ? "text-ink" : "text-white"}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-white lg:hidden"
          >
            <ul className="container-page divide-y divide-line py-4">
              {links.map((link, i) => (
                <motion.li key={link.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i + 0.1, duration: 0.3 }}>
                  <Link href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className="block py-4 font-display text-xl font-semibold text-ink aria-[current=page]:text-brand-600">
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="grid gap-1 pb-4 sm:grid-cols-2">
                      {serviceSlugs.map((slug) => (
                        <li key={slug}>
                          <Link href={`${base}/services/${slug}`} className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-brand-50 hover:text-brand-700">
                            {serviceTitles[slug]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="container-page grid gap-3 pb-10">
              <Link href={`${base}/contact#enquiry`} className="rounded-full bg-brand-500 px-5 py-3.5 text-center font-semibold text-white">
                {nav.getQuote}
              </Link>
              <a href={company.brochure} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3.5 font-semibold text-ink">
                <Download className="size-4" aria-hidden /> {nav.brochure}
              </a>
              {company.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex items-center justify-center gap-2 py-2 text-muted" dir="ltr">
                  <Phone className="size-4" aria-hidden /> {p.display}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
