import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { UI_DICTIONARY } from "@/content/dictionary";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.contact[l], path: "/contact", locale: l });
}



interface ContactPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ division?: string; service?: string }>;
}

export default async function ContactPage({ params, searchParams }: ContactPageProps) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  const resolvedParams = await searchParams;
  const defaultDivision =
    resolvedParams.division === "construction" ? "construction" : "automotive";
  const defaultService = resolvedParams.service || "";

  return (
    <ContactPageClient
      locale={locale}
      t={UI_DICTIONARY[locale]}
      defaultDivision={defaultDivision}
      defaultService={defaultService}
    />
  );
}
