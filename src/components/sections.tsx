import { ArrowRight, ChevronRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { company, serviceImage, type ServiceSlug } from "@/content/company";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal, RiseText } from "./motion";

export function SectionHeading({ eyebrow, title, description, align = "start", tone = "light" }: { eyebrow?: string; title: string; description?: string; align?: "start" | "center"; tone?: "light" | "dark" }) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow ${align === "center" ? "justify-center" : ""} ${tone === "dark" ? "text-accent-300" : ""}`}>
          <span className={`h-px w-8 ${tone === "dark" ? "bg-accent-400" : "bg-brand-500"}`} aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${tone === "dark" ? "text-white" : "text-navy-900"}`}>
        <RiseText text={title} />
      </h2>
      {description && <p className={`mt-5 text-lg leading-relaxed ${tone === "dark" ? "text-white/70" : "text-muted"}`}>{description}</p>}
    </Reveal>
  );
}

/** Banner for inner pages with title, intro and breadcrumb. */
export function PageHero({ locale, title, text, image, crumbs, homeLabel, breadcrumbLabel }: { locale: Locale; title: string; text: string; image: string; crumbs: { href?: string; label: string }[]; homeLabel: string; breadcrumbLabel: string }) {
  const trail = [{ href: `/${locale}`, label: homeLabel }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-40 text-white lg:pb-28 lg:pt-52">
      <Image src={image} alt="" fill priority sizes="100vw" className="animate-slow-zoom -z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/40 rtl:bg-gradient-to-l" />
      <div className="container-page">
        <Reveal>
          <nav aria-label={breadcrumbLabel}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
              {trail.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5 rtl:-scale-x-100" aria-hidden />}
                  {c.href && i < trail.length - 1 ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-accent-300">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function ServiceCard({ locale, slug, title, text, cta }: { locale: Locale; slug: ServiceSlug; title: string; text: string; cta: string }) {
  return (
    <Link
      href={`/${locale}/services/${slug}`}
      data-tilt
      className="group flex h-full flex-col overflow-clip rounded-2xl border border-line bg-white shadow-card transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift"
    >
      <div className="relative aspect-[3/2] overflow-clip">
        <Image src={serviceImage(slug)} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="scroll-zoom object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold text-navy-900">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{text}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          {cta}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function CtaBanner({ locale, t }: { locale: Locale; t: Dictionary["cta"] }) {
  return (
    <section className="container-page py-20 lg:py-28">
      <Reveal className="relative isolate overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
        <Image src="/images/services/sea-freight.jpg" alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-brand-700/60 rtl:bg-gradient-to-l" />
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h2>
            <p className="mt-4 text-lg text-white/75">{t.description}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href={`/${locale}/contact#enquiry`} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-navy-900 transition-all hover:-translate-y-0.5 hover:bg-accent-300">
              {t.primary}
              <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden />
            </Link>
            <a href={company.brochure} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10">
              <Download className="size-5" aria-hidden />
              {t.secondary}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`py-20 lg:py-28 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}
