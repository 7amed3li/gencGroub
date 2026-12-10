import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { AutomotivePageClient } from "@/components/pages/AutomotivePageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.automotive[l], path: "/automotive", locale: l, ogImage: "/images/atelier-daylight.jpg" });
}



export default function AutomotivePage() {
  return <AutomotivePageClient />;
}
