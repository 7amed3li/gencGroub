import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { BRAND_INFO } from "@/content/brand";
import type {
  AssemblyStageData,
  ConstructionProjectStudy,
  ConstructionServiceCategory,
  Locale,
} from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";
import type { IntentFaqBlock } from "@/content/intentFaq";
import { ProjectCard } from "@/components/construction/ProjectCard";
import dynamic from "next/dynamic";

const ConstructionAssemblyStory = dynamic(
  () => import("@/components/sections/ConstructionAssemblyStory").then((m) => m.ConstructionAssemblyStory)
);
import { MarketingLocationMap } from "@/components/ui/MarketingLocationMap";
import { IntentFaq } from "@/components/sections/IntentFaq";

export function ConstructionPageClient({
  locale,
  t,
  services,
  projects,
  stages,
  faq,
}: {
  locale: Locale;
  t: UiDictionary;
  services: ConstructionServiceCategory[];
  projects: ConstructionProjectStudy[];
  stages: AssemblyStageData[];
  faq: IntentFaqBlock;
}) {

  return (
    <div className="bg-[#F3F0E8] text-[#45483F] min-h-screen">
      {/* 1. Pure, Breathable Architectural Hero */}
      <section className="relative min-h-[86vh] flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#45483F] text-[#F3F0E8] border-b border-[#D8D3C7]">
        <Image
          src="/images/architecture-limestone.jpg"
          alt="Genç Group İnşaat"
          fill
          priority
          fetchPriority="high"
          quality={60}
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#353830]/95 via-[#45483F]/55 to-[#353830]/60" />

        <div aria-hidden="true" />

        <div className="container-editorial relative z-10 my-auto py-10">
          <div className="max-w-4xl">
            <h1 className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#D8D3C7] mb-4 sm:mb-6 font-normal leading-relaxed">
              {t.constructionPage.overline}
            </h1>

            <p className="font-display-editorial text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#F3F0E8] leading-[1.04]">
              {t.constructionPage.headline}
            </p>

            <p className="mt-6 text-sm sm:text-lg text-[#D8D3C7] max-w-xl font-light leading-relaxed">
              {t.constructionPage.subheadline}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-5 sm:gap-8">
              <Link prefetch={false}
                href={`/${locale}/construction/projects`}
                className="inline-flex items-center gap-3 bg-[#F3F0E8] text-[#45483F] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-[#D8D3C7]"
              >
                <span>{t.constructionPage.portfolioBtn}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={BRAND_INFO.constructionDivision.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-[#F3F0E8]/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3F0E8] transition-colors hover:bg-[#F3F0E8] hover:text-[#45483F]"
              >
                <span>{t.contactPage.whatsappBtn}</span>
                <span dir="ltr">{BRAND_INFO.constructionDivision.phoneDisplay}</span>
              </a>
              <Link prefetch={false}
                href={`/${locale}/contact?division=construction`}
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F3F0E8] border-b border-[#D8D3C7]/50 pb-1.5 hover:border-[#F3F0E8] transition-colors"
              >
                <span>{t.constructionPage.contactLink}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>

        {/* Single Clean Bottom Signature Strip */}
        <div className="container-editorial relative z-10">
          <div className="flex items-center justify-between border-t border-[#D8D3C7]/20 pt-5 text-[11px] uppercase tracking-[0.18em] text-[#D8D3C7]/85">
            <span>{t.constructionPage.bottomStrip}</span>
            <a
              href={BRAND_INFO.constructionDivision.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Google Haritalar'da Konumu Gör (Genç İnşaat)"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#D8D3C7]/85 hover:text-[#F3F0E8] transition-colors group"
            >
              <MapPinIcon className="h-3.5 w-3.5 text-[#B9BFA9] group-hover:text-[#F3F0E8]" />
              <span className="group-hover:underline underline-offset-4">
                {BRAND_INFO.constructionDivision.shortAddress || "Zeytinburnu, İstanbul"}
              </span>
              <ArrowUpRightIcon className="h-3 w-3 text-[#B9BFA9] opacity-75 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Interactive 4K Layered Architectural Assembly */}
      <ConstructionAssemblyStory locale={locale} t={t.assembly} stages={stages} />

      {/* 3. Architectural Philosophy */}
      <section className="section-padding border-b border-[#D8D3C7] bg-[#F3F0E8]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#4F5747]">
                {t.constructionPage.philOverline}
              </p>
              <h2 className="font-display-editorial text-4xl sm:text-5xl text-[#45483F] leading-[1.08]">
                {t.constructionPage.philHeadline}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-[#4F5747]">
              <p className="font-display-editorial text-2xl sm:text-3xl leading-[1.3] text-[#45483F]">
                {t.constructionPage.philLead}
              </p>
              <p className="text-base font-light leading-relaxed">
                {t.constructionPage.philBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Construction Services */}
      <section
        aria-labelledby="construction-services-heading"
        className="section-padding border-b border-[#D8D3C7] bg-[#E8E4DA]"
      >
        <div className="container-editorial">
          <div className="mb-14 lg:mb-16">
            <p className="text-xs uppercase tracking-[0.22em] text-[#4F5747] mb-3">
              {t.constructionPage.scopeOverline}
            </p>
            <h2
              id="construction-services-heading"
              className="font-display-editorial text-4xl sm:text-5xl lg:text-6xl text-[#45483F]"
            >
              {t.constructionPage.scopeHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-[#D8D3C7] pt-12">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#4F5747]">
                    {service.index} · {service.titleEn}
                  </p>
                  <h3 className="font-display-editorial text-3xl text-[#45483F]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4F5747] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <p className="pt-4 border-t border-[#D8D3C7] text-xs text-[#4F5747]">
                  {service.scopeDetails}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. Yarısı Bizden state support */}
      <section
        aria-labelledby="yarisi-bizden-heading"
        className="section-padding border-b border-[#D8D3C7] bg-[#45483F] text-[#F3F0E8]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D8D3C7]">
                {t.constructionPage.ybOverline}
              </p>
              <h2
                id="yarisi-bizden-heading"
                className="font-display-editorial text-4xl sm:text-5xl text-[#F3F0E8] leading-[1.08]"
              >
                {t.constructionPage.ybHeadline}
              </h2>
              <p className="text-sm text-[#D8D3C7] leading-relaxed">
                {t.constructionPage.ybDeadline}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="font-display-editorial text-2xl sm:text-3xl leading-[1.3] text-[#F3F0E8]">
                {t.constructionPage.ybLead}
              </p>

              <div className="grid grid-cols-3 gap-6 border-t border-[#D8D3C7]/20 pt-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D8D3C7]">
                    {t.constructionPage.ybGrantLabel}
                  </p>
                  <p className="font-display-editorial text-2xl sm:text-3xl text-[#F3F0E8] mt-1">
                    {t.constructionPage.ybGrantValue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D8D3C7]">
                    {t.constructionPage.ybLoanLabel}
                  </p>
                  <p className="font-display-editorial text-2xl sm:text-3xl text-[#F3F0E8] mt-1">
                    {t.constructionPage.ybLoanValue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D8D3C7]">
                    {t.constructionPage.ybMovingLabel}
                  </p>
                  <p className="font-display-editorial text-2xl sm:text-3xl text-[#F3F0E8] mt-1">
                    {t.constructionPage.ybMovingValue}
                  </p>
                </div>
              </div>

              <p className="text-base font-light leading-relaxed text-[#D8D3C7]">
                {t.constructionPage.ybTotal}. {t.constructionPage.ybProof}
              </p>

              <a
                href={BRAND_INFO.constructionDivision.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#F3F0E8] text-[#45483F] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-[#D8D3C7]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.constructionPage.ybCta}</span>
              </a>

              <p className="text-xs text-[#D8D3C7]/70 leading-relaxed">
                {t.constructionPage.ybSource}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Architectural Project Portfolio */}
      <section
        aria-labelledby="construction-portfolio-heading"
        className="section-padding bg-[#F3F0E8]"
      >
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#4F5747] mb-3">
                {t.constructionPage.projectsOverline}
              </p>
              <h2
                id="construction-portfolio-heading"
                className="font-display-editorial text-4xl sm:text-5xl lg:text-6xl text-[#45483F]"
              >
                {t.constructionPage.projectsHeadline}
              </h2>
            </div>

            <Link prefetch={false} href={`/${locale}/construction/projects`} className="link-editorial">
              <span>{t.constructionPage.allProjectsLink}</span>
              <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {projects.map((project, idx) => (
              <div
                key={project.slug}
                className={idx === 0 ? "lg:col-span-2" : "lg:col-span-1"}
              >
                <ProjectCard project={project} locale={locale} t={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <IntentFaq block={faq} headingId="construction-faq-heading" />

      {/* Full Interactive Marketing Construction Headquarters & Field Management Map */}
      <MarketingLocationMap locale={locale} division="construction" />
    </div>
  );
}

