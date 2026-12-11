import React from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/Icons";
import type { ConstructionProjectStudy, Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";
import { ProjectCard } from "@/components/construction/ProjectCard";

const COPY = {
  tr: {
    headline: "Seçili Projeler ve Mimari Yaklaşımlar.",
    subheadline:
      "Mimari konsept, malzeme disiplini ve mühendislik standartlarıyla şekillenen yapı projelerimiz.",
  },
  en: {
    headline: "Selected Projects & Architectural Studies.",
    subheadline:
      "Our building projects shaped by architectural concept, material discipline, and structural engineering standards.",
  },
  ar: {
    headline: "مشاريع مختارة ودراسات معمارية.",
    subheadline:
      "مشاريعنا الإنشائية المتشكلة وفق المفهوم المعماري، وانضباط الخامات، والمعايير الهندسية الدقيقة.",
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
    </div>
  );
}
