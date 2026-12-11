import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { UI_DICTIONARY } from "@/content/dictionary";
import { FOUNDER_INFO, getAutomotiveServices } from "@/content/siteData";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.about[l], path: "/about", locale: l });
}



export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  const f = FOUNDER_INFO;
  const founder = {
    name: f.name,
    title: locale === "tr" ? f.titleTr : locale === "ar" ? f.titleAr : f.titleEn,
    quote: locale === "tr" ? f.quoteTr : locale === "ar" ? f.quoteAr : f.quoteEn,
    bio: locale === "tr" ? f.bioTr : locale === "ar" ? f.bioAr : f.bioEn,
    milestones:
      locale === "tr" ? f.milestonesTr : locale === "ar" ? f.milestonesAr : f.milestonesEn,
    images: {
      officeEmblem: f.images.officeEmblem,
      standing: f.images.standing,
      seated: f.images.seated,
    },
  };
  return (
    <AboutPageClient
      locale={locale}
      t={UI_DICTIONARY[locale]}
      services={getAutomotiveServices(locale)}
      founder={founder}
    />
  );
}
