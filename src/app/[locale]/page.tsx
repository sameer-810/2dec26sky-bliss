import { ArrowRight, CheckCircle2, Container, Eye, FileCheck2, Globe2, Mail, MapPin, Phone, Route, Settings2, Target, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { CountUp, ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { NetworkMap } from "@/components/NetworkMap";
import { CtaBanner, Section, SectionHeading, ServiceCard } from "@/components/sections";
import { company, serviceSlugs, stats } from "@/content/company";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const whyIcons = [Globe2, Users, Container, Settings2, FileCheck2, Route];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={t.hero} />

      {/* Introduction */}
      <Section id="intro">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={t.intro.eyebrow} title={t.intro.title} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg font-medium leading-relaxed text-ink">{t.intro.lead}</p>
              <p className="mt-4 leading-relaxed text-muted">{t.intro.body}</p>
            </Reveal>
            <Stagger className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                { title: t.intro.whoTitle, text: t.intro.who },
                { title: t.intro.whatTitle, text: t.intro.what },
              ].map((b) => (
                <StaggerItem key={b.title} className="rounded-2xl border border-line bg-mist p-6">
                  <h3 className="font-display text-lg font-bold text-navy-900">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="relative">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift sm:aspect-[4/4.2]">
              <Image src="/images/gallery/gantry-cranes-port.jpg" alt={t.galleryPage.alt.gantryCranes} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </ImageReveal>
            <Reveal delay={0.3} className="absolute -bottom-8 start-4 w-56 overflow-hidden rounded-2xl border-4 border-white shadow-lift sm:start-[-2rem] sm:w-64">
              <div className="relative aspect-[4/3]">
                <Image src="/images/gallery/container-loading-terminal.jpg" alt={t.galleryPage.alt.terminalLoading} fill sizes="256px" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.45} className="absolute -top-6 end-4 rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-lift sm:end-[-1.5rem]">
              <p className="font-display text-4xl font-extrabold text-accent-400">
                <CountUp value={65} suffix="+" />
              </p>
              <p className="mt-1 max-w-36 text-sm text-white/75">{t.stats.ports}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <section aria-label={t.stats.label} className="relative overflow-hidden bg-navy-900 py-16 text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(11_138_199/0.35),transparent_60%)]" />
        <Stagger className="container-page relative grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.key} className="border-white/10 px-4 text-center lg:border-e lg:last:border-e-0">
              <p className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/70 sm:text-base">{t.stats[s.key]}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Services */}
      <Section className="bg-mist">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.servicesSection.eyebrow} title={t.servicesSection.title} description={t.servicesSection.description} />
          <Reveal>
            <Link href={`/${locale}/services`} className="group inline-flex shrink-0 items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              {t.common.viewAll}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceSlugs.map((slug) => (
            <StaggerItem key={slug}>
              <ServiceCard locale={locale} slug={slug} title={t.services[slug].title} text={t.services[slug].short} cta={t.common.readMore} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Why choose */}
      <Section>
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} description={t.why.description} align="center" />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((item, i) => {
            const Icon = whyIcons[i % whyIcons.length];
            return (
              <StaggerItem key={item.title} className="group rounded-2xl border border-line p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      {/* Network */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgb(11_138_199/0.25),transparent_55%)]" />
        <div className="container-page relative">
          <SectionHeading eyebrow={t.network.eyebrow} title={t.network.title} description={t.network.description} tone="dark" />
          <div className="mt-14">
            <NetworkMap label={t.network.mapLabel} regionLabels={t.network.regions} hubLabel={t.network.hub} />
          </div>
          <p className="mt-6 text-sm text-white/50">{t.network.note}</p>
        </div>
      </section>

      {/* Vision & mission */}
      <Section>
        <SectionHeading eyebrow={t.visionMission.eyebrow} title={`${t.visionMission.visionTitle} · ${t.visionMission.missionTitle}`} align="center" />
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
          <StaggerItem className="rounded-3xl bg-navy-900 p-8 text-white lg:p-10">
            <Eye className="size-9 text-accent-400" aria-hidden />
            <h3 className="mt-6 font-display text-2xl font-bold">{t.visionMission.visionTitle}</h3>
            <p className="mt-3 text-white/75">{t.visionMission.visionLead}</p>
            <ul className="mt-5 space-y-3">
              {t.visionMission.vision.map((v) => (
                <li key={v} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent-400" aria-hidden />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>
          <StaggerItem className="rounded-3xl border border-line bg-mist p-8 lg:p-10">
            <Target className="size-9 text-brand-500" aria-hidden />
            <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">{t.visionMission.missionTitle}</h3>
            <p className="mt-3 leading-relaxed text-muted">{t.visionMission.missionLead}</p>
          </StaggerItem>
          <StaggerItem className="rounded-3xl border border-line bg-mist p-8 lg:p-10">
            <TrendingUp className="size-9 text-brand-500" aria-hidden />
            <p className="mt-6 font-semibold text-navy-900">{t.visionMission.growthLead}</p>
            <ul className="mt-5 space-y-3">
              {t.visionMission.growth.map((g) => (
                <li key={g} className="flex gap-3 text-muted">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>
      </Section>

      {/* We make the difference */}
      <section className="relative isolate overflow-hidden py-20 text-white lg:py-28">
        <Image src="/images/gallery/multimodal-trade.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/50 rtl:bg-gradient-to-l" />
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow={t.difference.eyebrow} title={t.difference.title} tone="dark" />
          <Stagger className="grid gap-4">
            {t.difference.items.map((item, i) => (
              <StaggerItem key={item} className="flex items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
                <span className="font-display text-2xl font-extrabold text-accent-400" dir="ltr">
                  0{i + 1}
                </span>
                <p className="pt-1 text-white/85">{item}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Gallery preview */}
      <Section>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.galleryPreview.eyebrow} title={t.galleryPreview.title} />
          <Reveal>
            <Link href={`/${locale}/gallery`} className="group inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              {t.galleryPreview.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <Gallery t={t.galleryPage} limit={6} />
        </div>
      </Section>

      <CtaBanner locale={locale} t={t.cta} />

      {/* Contact strip */}
      <section className="border-t border-line bg-mist py-14">
        <Stagger className="container-page grid gap-6 md:grid-cols-3">
          <StaggerItem className="flex gap-4">
            <MapPin className="mt-1 size-6 shrink-0 text-brand-500" aria-hidden />
            <div>
              <h3 className="font-display font-bold text-navy-900">{t.contactPage.headOfficeTitle}</h3>
              <p className="mt-1 text-sm text-muted" dir="ltr" style={{ textAlign: "start" }}>
                {company.headOffice.lines.join(", ")}
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex gap-4">
            <Phone className="mt-1 size-6 shrink-0 text-brand-500" aria-hidden />
            <div>
              <h3 className="font-display font-bold text-navy-900">{t.contactPage.phoneTitle}</h3>
              {company.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} dir="ltr" className="block text-sm text-muted hover:text-brand-600">
                  {p.display}
                </a>
              ))}
            </div>
          </StaggerItem>
          <StaggerItem className="flex gap-4">
            <Mail className="mt-1 size-6 shrink-0 text-brand-500" aria-hidden />
            <div>
              <h3 className="font-display font-bold text-navy-900">{t.contactPage.emailTitle}</h3>
              <a href={`mailto:${company.email}`} className="text-sm text-muted hover:text-brand-600">
                {company.email}
              </a>
            </div>
          </StaggerItem>
        </Stagger>
      </section>
    </>
  );
}
