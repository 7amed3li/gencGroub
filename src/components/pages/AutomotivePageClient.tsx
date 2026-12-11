import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  InstagramIcon,
  WhatsAppIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { BRAND_INFO } from "@/content/brand";
import type {
  AssemblyStageData,
  AutomotivePortfolioItem,
  AutomotiveService,
  Locale,
} from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";
import type { IntentFaqBlock } from "@/content/intentFaq";
import { ServiceEditorialBlock } from "@/components/automotive/ServiceEditorialBlock";
import { BeforeAfterSlider } from "@/components/automotive/BeforeAfterSlider";
import dynamic from "next/dynamic";

const AutomotiveAssemblyStory = dynamic(
  () => import("@/components/sections/AutomotiveAssemblyStory").then((m) => m.AutomotiveAssemblyStory)
);
import { PrecisionMetricsStrip } from "@/components/sections/PrecisionMetricsStrip";
import { LuxuryMarqueeStrip } from "@/components/ui/LuxuryMarqueeStrip";
import { AutomotivePortfolioGrid } from "@/components/automotive/AutomotivePortfolioGrid";
import { ArchitecturalCornerTicks } from "@/components/ui/StoryScrollArchitecture";
import { MarketingLocationMap } from "@/components/ui/MarketingLocationMap";
import { IntentFaq } from "@/components/sections/IntentFaq";

export function AutomotivePageClient({
  locale,
  t,
  portfolioItems,
  services,
  stages,
  faq,
}: {
  locale: Locale;
  t: UiDictionary;
  portfolioItems: AutomotivePortfolioItem[];
  services: AutomotiveService[];
  stages: AssemblyStageData[];
  faq: IntentFaqBlock;
}) {
  const auto = BRAND_INFO.automotiveDivision;

  return (
    <div className="bg-[#F3F0E8] text-[#45483F]">
      {/* 1. Pure, Breathable Automotive Hero */}
      <section className="relative min-h-[86vh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden bg-[#45483F] text-[#F3F0E8] border-b border-[#D8D3C7]">
        <Image
          src="/images/atelier-daylight.jpg"
          alt="AutoClub Merter"
          fill
          priority
          fetchPriority="high"
          quality={60}
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#353830]/95 via-[#45483F]/55 to-[#353830]/60" />

        <div aria-hidden="true" />

        <div className="container-editorial relative z-10 my-auto py-8 sm:py-10">
          <div className="max-w-4xl">
            <h1 className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D8D3C7] mb-3.5 sm:mb-6 font-normal leading-relaxed">
              {t.automotivePage.overline}
            </h1>

            <p className="font-display-editorial text-[2.35rem] sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#F3F0E8] leading-[1.06]">
              {t.automotivePage.headline}
            </p>

            <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-[#D8D3C7] max-w-xl font-light leading-relaxed">
              {t.automotivePage.subheadline}
            </p>

            <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
              <a
                href={auto.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#F3F0E8] text-[#45483F] px-6 sm:px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-[#D8D3C7]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">
                  {t.automotivePage.appointmentBtn}: {auto.phoneDisplay}
                </span>
              </a>

              <a
                href="#gercek-uygulamalar"
                className="group inline-flex items-center justify-center sm:justify-start gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F3F0E8] border-b border-[#D8D3C7]/50 pb-1.5 self-center sm:self-auto hover:border-[#F3F0E8] transition-colors"
              >
                <span>{t.automotivePage.galleryLink}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
              </a>
            </div>
          </div>
        </div>

        {/* Single Clean Bottom Location Strip */}
        <div className="container-editorial relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D8D3C7]/20 pt-4 sm:pt-5 text-xs text-[#D8D3C7]/85">
            <a
              href={auto.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Google Haritalar'da Konumu Gör"
              className="inline-flex items-center gap-2 hover:text-[#F3F0E8] transition-colors group"
            >
              <MapPinIcon className="h-4 w-4 shrink-0 text-[#B9BFA9] group-hover:text-[#F3F0E8]" />
              <span className="group-hover:underline underline-offset-4">
                {auto.shortAddress || "Platform Merter Suites, İstanbul"}
              </span>
              <ArrowUpRightIcon className="h-3 w-3 text-[#B9BFA9] opacity-75 group-hover:opacity-100" />
            </a>
            <a
              href={auto.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AutoClub Merter Instagram"
              className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-[#F3F0E8] hover:text-[#D8D3C7] transition-colors group"
            >
              <InstagramIcon className="h-4 w-4 text-[#B9BFA9] group-hover:text-[#F3F0E8]" />
              <span>Instagram</span>
              <ArrowUpRightIcon className="h-3 w-3 text-[#B9BFA9] opacity-75 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </section>

      {/* Luxury Studio Marquee Ribbon */}
      <LuxuryMarqueeStrip variant="stone" locale={locale} />

      {/* 2. Interactive 4K Step-by-Step Automotive Assembly */}
      <AutomotiveAssemblyStory locale={locale} t={t.assembly} stages={stages} />

      {/* Precision Atelier Metrics Bar */}
      <PrecisionMetricsStrip locale={locale} />

      {/* 3. Real Workshop Portfolio from AutoClub Merter Studio */}
      <section
        id="gercek-uygulamalar"
        aria-labelledby="automotive-portfolio-heading"
        className="section-padding bg-[#F3F0E8] border-b border-[#D8D3C7]"
      >
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 lg:mb-16">
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4F5747] mb-2.5 sm:mb-3">
                {t.automotivePage.portfolioOverline}
              </p>
              <h2
                id="automotive-portfolio-heading"
                className="font-display-editorial text-3xl sm:text-5xl lg:text-6xl text-[#45483F]"
              >
                {t.automotivePage.portfolioHeadline}
              </h2>
            </div>

            <a
              href={auto.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial inline-flex items-center gap-2"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>{t.automotivePage.allWorksInstagram}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <AutomotivePortfolioGrid locale={locale} t={t} portfolioItems={portfolioItems} />
        </div>
      </section>

      {/* 4. Editorial Service Sections */}
      <section
        id="otomotiv-hizmetleri"
        aria-labelledby="automotive-services-heading"
        className="section-padding bg-[#E8E4DA]"
      >
        <div className="container-editorial">
          <div className="max-w-3xl pb-10 sm:pb-12 border-b border-[#D8D3C7]">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4F5747] mb-2.5 sm:mb-3">
              {t.automotivePage.servicesOverline}
            </p>
            <h2
              id="automotive-services-heading"
              className="font-display-editorial text-3xl sm:text-5xl lg:text-6xl text-[#45483F]"
            >
              {t.automotivePage.servicesHeadline}
            </h2>
            <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-[#4F5747] font-light leading-relaxed">
              {t.automotivePage.servicesIntro}
            </p>
          </div>

          <div>
            {services.map((service, idx) => (
              <ServiceEditorialBlock
                key={service.id}
                service={service}
                reversed={idx % 2 === 1}
                locale={locale}
                t={t}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Surface Comparison */}
      <section
        aria-labelledby="before-after-heading"
        className="section-padding bg-[#F3F0E8] border-t border-[#D8D3C7]"
      >
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 lg:mb-14">
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4F5747] mb-2.5 sm:mb-3">
                {t.automotivePage.surfaceOverline}
              </p>
              <h2
                id="before-after-heading"
                className="font-display-editorial text-3xl sm:text-5xl text-[#45483F]"
              >
                {t.automotivePage.surfaceHeadline}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#4F5747] max-w-md leading-relaxed">
              {t.automotivePage.surfaceDesc}
            </p>
          </div>

          <BeforeAfterSlider t={t} />

        </div>
      </section>

      <IntentFaq block={faq} headingId="automotive-faq-heading" />

      {/* Full Interactive Marketing Workshop Location & Map */}
      <MarketingLocationMap locale={locale} division="automotive" />

    </div>
  );
}
