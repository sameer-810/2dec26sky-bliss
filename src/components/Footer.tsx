import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company, serviceSlugs } from "@/content/company";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  const quick = [
    { href: base, label: dict.nav.home },
    { href: `${base}/about`, label: dict.nav.about },
    { href: `${base}/services`, label: dict.nav.services },
    { href: `${base}/gallery`, label: dict.nav.gallery },
    { href: `${base}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div aria-hidden className="pointer-events-none absolute -top-40 end-0 size-[36rem] rounded-full bg-brand-500/15 blur-3xl" />
      <div className="container-page relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Image src="/brand/sky-bliss-logo-white.png" alt="Sky Bliss Shipping Agency" width={220} height={57} className="h-auto w-52" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{dict.footer.about}</p>
          <a href={company.brochure} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-accent-400 hover:text-accent-300">
            <Download className="size-4" aria-hidden /> {dict.nav.brochure}
          </a>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white rtl:tracking-normal">{dict.footer.quickLinks}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-accent-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white rtl:tracking-normal">{dict.footer.services}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link href={`${base}/services/${slug}`} className="transition-colors hover:text-accent-300">
                  {dict.services[slug].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white rtl:tracking-normal">{dict.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden />
              <address className="not-italic" dir="ltr">
                {company.headOffice.lines.map((line) => (
                  <span key={line} className="block rtl:text-right">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            {company.phones.map((p) => (
              <li key={p.tel} className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden />
                <a href={`tel:${p.tel}`} dir="ltr" className="hover:text-accent-300">
                  {p.display}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden />
              <a href={`mailto:${company.email}`} className="hover:text-accent-300">
                {company.email}
              </a>
            </li>
          </ul>
          <Link href={`${base}/contact#enquiry`} className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 hover:text-white">
            {dict.cta.primary}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. {dict.footer.rights}
          </p>
          <p dir="ltr">NVOCC · Freight Forwarding · Global Container Trading</p>
        </div>
      </div>
    </footer>
  );
}
