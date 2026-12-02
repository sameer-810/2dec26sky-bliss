"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale } from "@/i18n/config";

// Not-found pages receive no params or server data, so the three messages are inlined.
const copy = {
  en: { title: "Page not found", text: "The page you are looking for does not exist or has moved.", back: "Back to home" },
  ar: { title: "الصفحة غير موجودة", text: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.", back: "العودة إلى الرئيسية" },
  fa: { title: "صفحه پیدا نشد", text: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.", back: "بازگشت به صفحه اصلی" },
};

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const t = copy[locale];
  return (
    <section className="flex min-h-[80vh] items-center bg-gradient-to-b from-navy-950 to-navy-900 pt-24 text-white">
      <div className="container-page text-center">
        <p className="font-display text-8xl font-extrabold text-accent-400" dir="ltr">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold">{t.title}</h1>
        <p className="mt-3 text-white/70">{t.text}</p>
        <Link href={`/${locale}`} className="mt-8 inline-flex rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-white hover:bg-brand-600">
          {t.back}
        </Link>
      </div>
    </section>
  );
}
