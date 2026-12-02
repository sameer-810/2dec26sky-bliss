import { Building2, ExternalLink, Info, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, Section } from "@/components/sections";
import { company, serviceSlugs } from "@/content/company";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { subjects, type Subject } from "@/lib/contact-schema";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata(locale, "/contact", t.meta.contact.title, t.meta.contact.description, "/images/services/customs-clearance.jpg");
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  const subjectLabels = Object.fromEntries(
    subjects.map((s) => [s, s === "general" ? t.form.subjectGeneral : s === "quote" ? t.form.subjectQuote : t.services[s as (typeof serviceSlugs)[number]].title]),
  ) as Record<Subject, string>;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.headOffice.mapQuery)}&hl=${locale}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.headOffice.mapQuery)}`;

  const contactLine = (
    <span className="flex flex-wrap gap-x-4 gap-y-1">
      <a href={`tel:${company.phones[1].tel}`} dir="ltr" className="font-semibold underline">
        {company.phones[1].display}
      </a>
      <a href={`mailto:${company.email}`} className="font-semibold underline">
        {company.email}
      </a>
    </span>
  );

  return (
    <>
      <PageHero locale={locale} title={t.contactPage.heroTitle} text={t.contactPage.heroText} image="/images/services/customs-clearance.jpg" crumbs={[{ label: t.nav.contact }]} homeLabel={t.common.home} breadcrumbLabel={t.common.breadcrumb} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[24rem_1fr] lg:gap-16">
          <Stagger className="space-y-5">
            <StaggerItem className="rounded-2xl bg-navy-900 p-6 text-white">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-300 rtl:tracking-normal">
                <Building2 className="size-4" aria-hidden /> {t.contactPage.companyTitle}
              </p>
              <p className="mt-2 font-display text-lg font-bold" dir="ltr" style={{ textAlign: "start" }}>
                {company.legalName}
              </p>
            </StaggerItem>

            <StaggerItem className="rounded-2xl border border-line p-6">
              <h2 className="flex items-center gap-2 font-display font-bold text-navy-900">
                <MapPin className="size-5 text-brand-500" aria-hidden /> {t.contactPage.headOfficeTitle}
              </h2>
              <address className="mt-3 not-italic leading-relaxed text-muted" dir="ltr" style={{ textAlign: "start" }}>
                {company.headOffice.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-xs text-muted/80">{t.contactPage.headOfficeNote}</p>
            </StaggerItem>

            <StaggerItem className="rounded-2xl border border-dashed border-line p-6">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                <Info className="size-4 text-muted" aria-hidden /> {t.contactPage.otherAddressTitle}
              </h2>
              <address className="mt-2 text-sm not-italic leading-relaxed text-muted" dir="ltr" style={{ textAlign: "start" }}>
                {company.footerAddress.lines.join(", ")}
              </address>
              <p className="mt-2 text-xs text-muted/80">{t.contactPage.otherAddressNote}</p>
            </StaggerItem>

            <StaggerItem className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-line p-6">
                <h2 className="flex items-center gap-2 font-display font-bold text-navy-900">
                  <Phone className="size-5 text-brand-500" aria-hidden /> {t.contactPage.phoneTitle}
                </h2>
                {company.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} dir="ltr" className="mt-2 block font-medium text-muted transition-colors hover:text-brand-600" style={{ textAlign: "start" }}>
                    {p.display}
                  </a>
                ))}
              </div>
              <div className="rounded-2xl border border-line p-6">
                <h2 className="flex items-center gap-2 font-display font-bold text-navy-900">
                  <Mail className="size-5 text-brand-500" aria-hidden /> {t.contactPage.emailTitle}
                </h2>
                <a href={`mailto:${company.email}`} className="mt-2 block font-medium text-muted transition-colors hover:text-brand-600">
                  {company.email}
                </a>
              </div>
            </StaggerItem>

            <StaggerItem className="rounded-2xl border border-line p-6">
              <h2 className="font-display font-bold text-navy-900">{t.contactPage.branchesTitle}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {company.branches.map((b) => (
                  <li key={b} className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
                    {b}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </Stagger>

          <Reveal id="enquiry" className="scroll-mt-28 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10">
            <h2 className="font-display text-3xl font-bold text-navy-900">{t.contactPage.formTitle}</h2>
            <p className="mb-8 mt-2 text-sm text-muted">{t.contactPage.formText}</p>
            <ContactForm locale={locale} t={t.form} subjectLabels={subjectLabels} contactLine={contactLine} />
          </Reveal>
        </div>
      </Section>

      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal className="relative overflow-hidden rounded-3xl border border-line shadow-card">
            <iframe src={mapSrc} title={t.contactPage.mapTitle} className="block h-[26rem] w-full grayscale-[25%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <a href={mapLink} target="_blank" rel="noopener" className="absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-lift hover:text-brand-600">
              {t.contactPage.openInMaps}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
