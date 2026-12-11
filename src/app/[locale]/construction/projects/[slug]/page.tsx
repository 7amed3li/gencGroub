import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { constructMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/i18n";
import { CONSTRUCTION_PROJECT_STUDIES, getConstructionProjects } from "@/content/siteData";
import { ProjectDetailPageClient } from "@/components/pages/ProjectDetailPageClient";

interface ProjectDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return ["tr", "en", "ar"].flatMap((locale) =>
    CONSTRUCTION_PROJECT_STUDIES.map((project) => ({ locale, slug: project.slug }))
  );
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project =
    getConstructionProjects(isLocale(locale) ? locale : "tr").find(
      (p) => p.slug === slug
    ) ?? CONSTRUCTION_PROJECT_STUDIES.find((p) => p.slug === slug);

  if (!project) {
    return constructMetadata({
      title: "Proje Bulunamadı | Genç Group İnşaat",
      description: "Aradığınız proje bulunamadı.",
      path: "/construction/projects",
      locale: isLocale(locale) ? locale : "tr",
      noIndex: true,
    });
  }

  const isVerifiedProject = slug === "zeytinburnu-seyitnizam-g33";

  return constructMetadata({
    title: `${project.title} | Genç Group İnşaat`,
    description: project.editorialSummary,
    path: `/construction/projects/${project.slug}`,
    locale: isLocale(locale) ? locale : "tr",
    ogImage: project.heroImage,
    // Real verified project is indexed; concept studies remain noindex.
    noIndex: !isVerifiedProject,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "tr";
  const project = getConstructionProjects(locale).find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailPageClient locale={locale} project={project} />;
}
