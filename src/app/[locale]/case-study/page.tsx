import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.caseStudy[l], path: "/case-study", locale: l, ogImage: "/images/hero-construction.png" });
}



export default async function RootCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Genç Group 3D & AI Digital Architecture Case Study, Hamed Mohamed",
    url: "https://www.gencgroupinsaat.com.tr/case-study",
    author: {
      "@type": "Person",
      "@id": "https://www.hamedmohamed.dev/#person",
      name: "Hamed Mohamed",
      jobTitle: "Full-Stack Software Engineer",
      url: "https://www.hamedmohamed.dev",
      sameAs: [
        "https://www.hamedmohamed.dev",
        "https://www.hamedmohamed.dev/tr/case-studies/genc-group-corporate-platform",
        "https://www.hamedmohamed.dev/en/case-studies/genc-group-corporate-platform",
        "https://www.hamedmohamed.dev/ar/case-studies/genc-group-corporate-platform",
      ],
    },
    sameAs: [
      "https://www.hamedmohamed.dev/tr/case-studies/genc-group-corporate-platform",
      "https://www.hamedmohamed.dev/en/case-studies/genc-group-corporate-platform",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyView locale={locale} />
    </>
  );
}

