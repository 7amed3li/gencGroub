import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { AUTO_ASSEMBLY_STAGES_BY_LOCALE, UI_DICTIONARY } from "@/content/dictionary";
import { getAutomotivePortfolio, getAutomotiveServices } from "@/content/siteData";
import { AUTOMOTIVE_FAQ } from "@/content/intentFaq";
import { AutomotivePageClient } from "@/components/pages/AutomotivePageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.automotive[l], path: "/automotive", locale: l, ogImage: "/images/atelier-daylight.jpg" });
}



export default async function AutomotivePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  return (
    <AutomotivePageClient
      locale={locale}
      t={UI_DICTIONARY[locale]}
      portfolioItems={getAutomotivePortfolio(locale)}
      services={getAutomotiveServices(locale)}
      stages={AUTO_ASSEMBLY_STAGES_BY_LOCALE[locale]}
      faq={AUTOMOTIVE_FAQ[locale]}
    />
  );
}
