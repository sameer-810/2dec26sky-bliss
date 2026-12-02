import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Stagger, StaggerItem } from "@/components/motion";
import { CtaBanner, PageHero, Section, SectionHeading, ServiceCard } from "@/components/sections";
import { serviceSlugs } from "@/content/company";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata(locale, "/services", t.meta.services.title, t.meta.services.description, "/images/services/sea-freight.jpg");
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  return (
    <>
      <PageHero locale={locale} title={t.servicesPage.heroTitle} text={t.servicesPage.heroText} image="/images/gallery/gantry-cranes-port.jpg" crumbs={[{ label: t.nav.services }]} homeLabel={t.common.home} breadcrumbLabel={t.common.breadcrumb} />
      <Section>
        <SectionHeading eyebrow={t.servicesSection.eyebrow} title={t.servicesSection.title} description={t.servicesSection.description} />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceSlugs.map((slug) => (
            <StaggerItem key={slug}>
              <ServiceCard locale={locale} slug={slug} title={t.services[slug].title} text={t.services[slug].short} cta={t.common.learnMore} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <CtaBanner locale={locale} t={t.cta} />
    </>
  );
}
