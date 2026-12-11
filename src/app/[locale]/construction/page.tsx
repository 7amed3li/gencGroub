import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { CONSTRUCTION_ASSEMBLY_STAGES_BY_LOCALE, UI_DICTIONARY } from "@/content/dictionary";
import { getConstructionProjects, getConstructionServices } from "@/content/siteData";
import { CONSTRUCTION_FAQ } from "@/content/intentFaq";
import { ConstructionPageClient } from "@/components/pages/ConstructionPageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.construction[l], path: "/construction", locale: l, ogImage: "/images/architecture-limestone.jpg" });
}



export default async function ConstructionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  return (
    <ConstructionPageClient
      locale={locale}
      t={UI_DICTIONARY[locale]}
      services={getConstructionServices(locale)}
      projects={getConstructionProjects(locale)}
      stages={CONSTRUCTION_ASSEMBLY_STAGES_BY_LOCALE[locale]}
      faq={CONSTRUCTION_FAQ[locale]}
    />
  );
}
