import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { UI_DICTIONARY } from "@/content/dictionary";
import { getAutomotiveServices } from "@/content/siteData";
import { AutomotiveServicesPageClient } from "@/components/pages/AutomotiveServicesPageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.automotiveServices[l], path: "/automotive/services", locale: l, ogImage: "/images/hero-automotive.png" });
}



export default async function AutomotiveServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  return (
    <AutomotiveServicesPageClient
      locale={locale}
      t={UI_DICTIONARY[locale]}
      services={getAutomotiveServices(locale)}
    />
  );
}
