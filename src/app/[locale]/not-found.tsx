import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowLeftIcon } from "@/components/ui/Icons";
import { NotFoundTitle } from "@/components/ui/NotFoundTitle";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/content/siteData";

const COPY: Record<
  Locale,
  { title: string; body: string; home: string; automotive: string; construction: string; contact: string }
> = {
  tr: {
    title: "Aradığınız Sayfa Mevcut Değil.",
    body: "Ulaşmaya çalıştığınız adres taşınmış veya kaldırılmış olabilir. Dilerseniz aşağıdaki bölümlerden devam edin.",
    home: "Ana Sayfaya Dön",
    automotive: "AutoClub Merter",
    construction: "Genç Group İnşaat",
    contact: "İletişim",
  },
  en: {
    title: "This Page Does Not Exist.",
    body: "The address you tried may have moved or been removed. You can continue from one of the sections below.",
    home: "Back to Home",
    automotive: "AutoClub Merter",
    construction: "Genç Group Construction",
    contact: "Contact",
  },
  ar: {
    title: "هذه الصفحة غير موجودة.",
    body: "ربما نُقل العنوان الذي حاولت الوصول إليه أو حُذف. يمكنك المتابعة من أحد الأقسام التالية.",
    home: "العودة إلى الرئيسية",
    automotive: "AutoClub Merter",
    construction: "Genç Group للإنشاءات",
    contact: "تواصل معنا",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const headerLocale = (await headers()).get("x-locale");
  const locale: Locale = headerLocale && isLocale(headerLocale) ? headerLocale : "tr";
  return {
    title: `${COPY[locale].title} | Genç Group`,
    robots: { index: false, follow: true },
  };
}

export default async function NotFound() {
  const headerLocale = (await headers()).get("x-locale");
  const locale: Locale = headerLocale && isLocale(headerLocale) ? headerLocale : "tr";
  const t = COPY[locale];

  return (
    <section className="min-h-[80vh] flex items-center bg-[#F3F0E8] text-[#45483F] pt-28 pb-20">
      <NotFoundTitle title={`${t.title} | Genç Group`} />
      <div className="container-editorial max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-[#4F5747] mb-4">
          404
        </p>
        <h1 className="font-display-editorial text-5xl sm:text-6xl mb-6 text-[#45483F]">
          {t.title}
        </h1>
        <p className="text-base sm:text-lg text-[#4F5747] mb-10 leading-relaxed">
          {t.body}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link prefetch={false} href={`/${locale}`} className="btn-olive-primary">
            <ArrowLeftIcon className="h-4 w-4 rtl:rotate-180" />
            <span>{t.home}</span>
          </Link>
          <Link prefetch={false} href={`/${locale}/automotive`} className="btn-stone-outline">
            <span>{t.automotive}</span>
          </Link>
          <Link prefetch={false} href={`/${locale}/construction`} className="btn-stone-outline">
            <span>{t.construction}</span>
          </Link>
          <Link prefetch={false} href={`/${locale}/contact`} className="btn-stone-outline">
            <span>{t.contact}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
