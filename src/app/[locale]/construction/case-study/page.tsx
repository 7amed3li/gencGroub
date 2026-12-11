import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.caseStudy[l], path: "/construction/case-study", locale: l, ogImage: "/images/hero-construction.png", noIndex: true });
}



export default async function CaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  return <CaseStudyView locale={locale} />;
}

