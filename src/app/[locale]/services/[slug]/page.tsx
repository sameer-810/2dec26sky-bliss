import { ArrowRight, CheckCircle2, Mail, Phone, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, Section } from "@/components/sections";
import { company, isServiceSlug, serviceImage, serviceSlugs } from "@/content/company";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isServiceSlug(slug)) return {};
  const t = await getDictionary(locale);
  const s = t.services[slug];
  return pageMetadata(locale, `/services/${slug}`, `${s.title} | ${t.meta.siteName}`, s.short, serviceImage(slug));
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isServiceSlug(slug)) notFound();
  const t = await getDictionary(locale);
  const s = t.services[slug];
  const others = serviceSlugs.filter((x) => x !== slug);

  return (
    <>
      <PageHero
        locale={locale}
        title={s.title}
        text={s.short}
        image={serviceImage(slug)}
        crumbs={[{ href: `/${locale}/services`, label: t.nav.services }, { label: s.title }]}
        homeLabel={t.common.home}
        breadcrumbLabel={t.common.breadcrumb}
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <article>
            <ImageReveal className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-lift">
              <Image src={serviceImage(slug)} alt={s.title} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            </ImageReveal>
            <Reveal className="mt-12">
              <h2 className="font-display text-3xl font-bold text-navy-900">{t.servicesPage.overviewTitle}</h2>
              <p className="mt-5 text-lg font-medium leading-relaxed text-ink">{s.paragraphs[0]}</p>
              {s.paragraphs.slice(1).map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <Reveal className="rounded-3xl border border-line bg-mist p-7">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-navy-900">
                  <CheckCircle2 className="size-6 text-brand-500" aria-hidden />
                  {t.servicesPage.capabilitiesTitle}
                </h2>
                <Stagger className="mt-5 space-y-3">
                  {s.capabilities.map((c) => (
                    <StaggerItem key={c} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                      {c}
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
              <Reveal delay={0.1} className="rounded-3xl bg-navy-900 p-7 text-white">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold">
                  <Sparkles className="size-6 text-accent-400" aria-hidden />
                  {t.servicesPage.benefitsTitle}
                </h2>
                <Stagger className="mt-5 space-y-3">
                  {s.benefits.map((b) => (
                    <StaggerItem key={b} className="flex gap-3 text-sm leading-relaxed text-white/80">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-400" aria-hidden />
                      {b}
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="rounded-3xl bg-gradient-to-br from-brand-700 to-navy-900 p-7 text-white">
              <h2 className="font-display text-xl font-bold">{t.servicesPage.enquireTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{t.servicesPage.enquireText}</p>
              <Link href={`/${locale}/contact?subject=${slug}#enquiry`} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-accent-300">
                {t.common.enquireNow}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
              </Link>
              <div className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm">
                {company.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2.5 text-white/80 hover:text-white">
                    <Phone className="size-4" aria-hidden />
                    <span dir="ltr">{p.display}</span>
                  </a>
                ))}
                <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 text-white/80 hover:text-white">
                  <Mail className="size-4" aria-hidden />
                  {company.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="rounded-3xl border border-line p-7">
              <h2 className="font-display text-lg font-bold text-navy-900">{t.servicesPage.otherServices}</h2>
              <ul className="mt-4 space-y-1">
                {others.map((o) => (
                  <li key={o}>
                    <Link href={`/${locale}/services/${o}`} className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-brand-50 hover:text-brand-700">
                      {t.services[o].title}
                      <ArrowRight className="size-4 opacity-0 transition-all group-hover:opacity-100 rtl:-scale-x-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </Section>
    </>
  );
}
