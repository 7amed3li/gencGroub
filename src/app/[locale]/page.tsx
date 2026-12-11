import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PAGE_META } from "@/lib/pageMeta";
import { isLocale } from "@/lib/i18n";
import dynamic from "next/dynamic";

const StoryProgressSpine = dynamic(
  () => import("@/components/ui/StoryProgressSpine").then((m) => m.StoryProgressSpine)
);
import { LuxuryMarqueeStrip } from "@/components/ui/LuxuryMarqueeStrip";
import { HeroSection } from "@/components/sections/HeroSection";
const SplitBusinessSection = dynamic(
  () => import("@/components/sections/SplitBusinessSection").then((m) => m.SplitBusinessSection)
);
const AutomotiveAssemblyStory = dynamic(
  () => import("@/components/sections/AutomotiveAssemblyStory").then((m) => m.AutomotiveAssemblyStory)
);
const ConstructionAssemblyStory = dynamic(
  () => import("@/components/sections/ConstructionAssemblyStory").then((m) => m.ConstructionAssemblyStory)
);
import { PrecisionMetricsStrip } from "@/components/sections/PrecisionMetricsStrip";
import { GroupIntroSection } from "@/components/sections/GroupIntroSection";
import { DivisionsShowcase } from "@/components/sections/DivisionsShowcase";
const SelectedWorksSection = dynamic(
  () => import("@/components/sections/SelectedWorksSection").then((m) => m.SelectedWorksSection)
);
import { BrandStatementSection } from "@/components/sections/BrandStatementSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";
import {
  AUTO_ASSEMBLY_STAGES_BY_LOCALE,
  CONSTRUCTION_ASSEMBLY_STAGES_BY_LOCALE,
  UI_DICTIONARY,
} from "@/content/dictionary";
import {
  getAutomotivePortfolio,
  getAutomotiveServices,
  getConstructionProjects,
} from "@/content/siteData";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "tr";
  return constructMetadata({ ...PAGE_META.home[l], path: "/", locale: l });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  const t = UI_DICTIONARY[locale];

  return (
    <>
      <StoryProgressSpine chapters={t.storyChapters} locale={locale} />
      <HeroSection locale={locale} t={t} />
      <LuxuryMarqueeStrip variant="stone" locale={locale} />
      <SplitBusinessSection locale={locale} t={t.split} />
      <AutomotiveAssemblyStory
        locale={locale}
        t={t.assembly}
        stages={AUTO_ASSEMBLY_STAGES_BY_LOCALE[locale]}
      />
      <ConstructionAssemblyStory
        locale={locale}
        t={t.assembly}
        stages={CONSTRUCTION_ASSEMBLY_STAGES_BY_LOCALE[locale]}
      />
      <PrecisionMetricsStrip locale={locale} />
      <GroupIntroSection locale={locale} t={t} />
      <DivisionsShowcase
        locale={locale}
        t={t}
        services={getAutomotiveServices(locale)}
      />
      <SelectedWorksSection
        locale={locale}
        t={t.selectedWorks}
        allAutoWorks={getAutomotivePortfolio(locale).map((item) => ({
          id: item.id,
          code: item.code,
          category: item.category,
          vehicle: item.vehicle,
          title: item.title,
          summary: item.summary,
          operations: item.operations,
          image: item.image,
          instagramPostUrl: item.instagramPostUrl,
        }))}
        constructionProjects={getConstructionProjects(locale).map((project) => ({
          slug: project.slug,
          title: project.title,
          category: project.category,
          statusLabel: project.statusLabel,
          editorialSummary: project.editorialSummary,
          heroImage: project.heroImage,
        }))}
      />
      <BrandStatementSection locale={locale} t={t} />
      <ContactCTASection locale={locale} t={t} />
    </>
  );
}
