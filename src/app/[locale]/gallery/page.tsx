import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { CtaBanner, PageHero, Section } from "@/components/sections";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata(locale, "/gallery", t.meta.gallery.title, t.meta.gallery.description, "/images/gallery/container-ship-coast.jpg");
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  return (
    <>
      <PageHero locale={locale} title={t.galleryPage.heroTitle} text={t.galleryPage.heroText} image="/images/gallery/container-ship-blue-sky.jpg" crumbs={[{ label: t.nav.gallery }]} homeLabel={t.common.home} breadcrumbLabel={t.common.breadcrumb} />
      <Section>
        <Gallery t={t.galleryPage} />
      </Section>
      <CtaBanner locale={locale} t={t.cta} />
    </>
  );
}
