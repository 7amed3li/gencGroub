import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import { ConstructionProjectsPageClient } from "@/components/pages/ConstructionProjectsPageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.constructionProjects[l], path: "/construction/projects", locale: l, ogImage: "/images/hero-construction.png" });
}



export default function ConstructionProjectsPage() {
  return <ConstructionProjectsPageClient />;
}
