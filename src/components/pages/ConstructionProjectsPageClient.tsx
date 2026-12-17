import React from "react";
import Link from "next/link";
import { ArrowLeftIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { BRAND_INFO } from "@/content/brand";
import type { ConstructionProjectStudy, Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";
import { ProjectCard } from "@/components/construction/ProjectCard";

const COPY = {
  tr: {
    headline: "Seçili Projeler ve Mimari Yaklaşımlar.",
    subheadline:
      "Mimari konsept, malzeme disiplini ve mühendislik standartlarıyla şekillenen yapı projelerimiz.",
    ctaHeadline: "Kendi yapınız için de konuşalım.",
    ctaText:
      "Riskli yapınız, arsanız ya da dönüşüm sürecinizle ilgili ilk adımı WhatsApp üzerinden bize yazarak atabilirsiniz.",
    ctaButton: "WhatsApp İletişim",
  },
  en: {
    headline: "Selected Projects & Architectural Studies.",
    subheadline:
      "Our building projects shaped by architectural concept, material discipline, and structural engineering standards.",
    ctaHeadline: "Let us talk about your building too.",
    ctaText:
      "Message us on WhatsApp to take the first step for your risky building, your land, or your urban renewal process.",
    ctaButton: "WhatsApp Contact",
  },
  ar: {
    headline: "مشاريع مختارة ودراسات معمارية.",
    subheadline:
      "مشاريعنا الإنشائية المتشكلة وفق المفهوم المعماري، وانضباط الخامات، والمعايير الهندسية الدقيقة.",
    ctaHeadline: "لنتحدث عن مبناك أيضاً.",
    ctaText:
      "راسلنا عبر واتساب لاتخاذ الخطوة الأولى بشأن مبناك المعرّض للخطر أو أرضك أو عملية التجديد العمراني الخاصة بك.",
    ctaButton: "تواصل عبر واتساب",
  },
} as const;

export function ConstructionProjectsPageClient({
  locale,
  t,
  projects,
}: {
  locale: Locale;
  t: UiDictionary;
  projects: ConstructionProjectStudy[];
}) {
  const c = COPY[locale];

  return (
    <div className="bg-[#F3F0E8] text-[#45483F] min-h-screen pt-28">
      <section className="py-16 lg:py-24 border-b border-[#D8D3C7] bg-[#E8E4DA]">
        <div className="container-editorial">
          <Link prefetch={false}
            href={`/${locale}/construction`}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#4F5747] hover:text-[#45483F] mb-8"
          >
            <ArrowLeftIcon className="h-4 w-4 rtl:rotate-180" />
            <span>Genç Group İnşaat</span>
          </Link>

          <div className="max-w-3xl space-y-5">
            <h1 className="font-display-editorial text-5xl sm:text-6xl text-[#45483F]">
              {c.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#4F5747] font-light leading-relaxed">
              {c.subheadline}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F3F0E8]">
        <div className="container-editorial">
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

      <section className="section-padding bg-[#45483F] text-[#F3F0E8]">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-6">
            <h2 className="font-display-editorial text-4xl sm:text-5xl">
              {c.ctaHeadline}
            </h2>
            <p className="text-base sm:text-lg font-light leading-relaxed text-[#D8D3C7]">
              {c.ctaText}
            </p>
            <a
              href={BRAND_INFO.constructionDivision.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#F3F0E8] text-[#45483F] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-[#D8D3C7]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{c.ctaButton}</span>
              <span dir="ltr">{BRAND_INFO.constructionDivision.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
