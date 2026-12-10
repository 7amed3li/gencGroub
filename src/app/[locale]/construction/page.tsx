import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { ConstructionPageClient } from "@/components/pages/ConstructionPageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.construction[l], path: "/construction", locale: l, ogImage: "/images/architecture-limestone.jpg" });
}



export default function ConstructionPage() {
  return <ConstructionPageClient />;
}
