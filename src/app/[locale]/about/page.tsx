import { Building2, CheckCircle2, Eye, MapPin, Target, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CountUp, ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections";
import { company, portRegions, stats } from "@/content/company";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata(locale, "/about", t.meta.about.title, t.meta.about.description, "/images/gallery/multimodal-trade.jpg");
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  return (
    <>
      <PageHero locale={locale} title={t.about.heroTitle} text={t.about.heroText} image="/images/gallery/multimodal-trade.jpg" crumbs={[{ label: t.nav.about }]} homeLabel={t.common.home} breadcrumbLabel={t.common.breadcrumb} />

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
            <Image src="/images/gallery/container-loading-terminal.jpg" alt={t.galleryPage.alt.terminalLoading} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </ImageReveal>
          <div>
            <SectionHeading eyebrow={t.intro.eyebrow} title={t.intro.title} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg font-medium leading-relaxed text-ink">{t.intro.lead}</p>
              <p className="mt-4 leading-relaxed text-muted">{t.intro.body}</p>
            </Reveal>
          </div>
        </div>

        <Stagger className="mt-20 grid gap-6 md:grid-cols-2">
          {[
            { title: t.intro.whoTitle, text: t.intro.who, Icon: Building2 },
            { title: t.intro.whatTitle, text: t.intro.what, Icon: CheckCircle2 },
          ].map(({ title, text, Icon }) => (
            <StaggerItem key={title} className="rounded-3xl border border-line bg-mist p-8 lg:p-10">
              <Icon className="size-8 text-brand-500" aria-hidden />
              <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">{title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <section aria-label={t.stats.label} className="bg-navy-900 py-16 text-white">
        <Stagger className="container-page grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.key} className="px-4 text-center">
              <p className="font-display text-5xl font-extrabold text-white">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/70">{t.stats[s.key]}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-navy-900 p-8 text-white lg:p-12">
            <Eye className="size-9 text-accent-400" aria-hidden />
            <h2 className="mt-6 font-display text-3xl font-bold">{t.visionMission.visionTitle}</h2>
            <p className="mt-3 text-white/75">{t.visionMission.visionLead}</p>
            <ul className="mt-6 space-y-3">
              {t.visionMission.vision.map((v) => (
                <li key={v} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent-400" aria-hidden />
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-line bg-mist p-8 lg:p-12">
            <Target className="size-9 text-brand-500" aria-hidden />
            <h2 className="mt-6 font-display text-3xl font-bold text-navy-900">{t.visionMission.missionTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t.visionMission.missionLead}</p>
            <p className="mt-6 flex items-center gap-2 font-semibold text-navy-900">
              <TrendingUp className="size-5 text-brand-500" aria-hidden />
              {t.visionMission.growthLead}
            </p>
            <ul className="mt-4 space-y-3">
              {t.visionMission.growth.map((g) => (
                <li key={g} className="flex gap-3 text-muted">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.network.eyebrow} title={t.about.presenceTitle} description={t.about.presenceText} />
            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
              {portRegions.map((r) => (
                <StaggerItem key={r.key} className="rounded-2xl border border-line bg-white p-5">
                  <h3 className="font-display font-bold text-navy-900">{t.network.regions[r.key]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted" dir="ltr" style={{ textAlign: "start" }}>
                    {r.ports.map((p) => p.name).join(", ")}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div>
            <Reveal className="rounded-3xl bg-white p-8 shadow-card lg:p-10">
              <h2 className="font-display text-2xl font-bold text-navy-900">{t.about.branchesTitle}</h2>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                {company.branches.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 rounded-xl bg-brand-50 px-4 py-3 font-semibold text-brand-700">
                    <MapPin className="size-4" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="mt-6 rounded-3xl bg-white p-8 shadow-card lg:p-10">
              <h2 className="font-display text-2xl font-bold text-navy-900">{t.about.capabilitiesTitle}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {t.about.capabilities.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm text-muted">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} description={t.why.description} align="center" />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <div data-tilt className="h-full rounded-2xl border border-line bg-white p-7 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="font-display text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBanner locale={locale} t={t.cta} />
    </>
  );
}
