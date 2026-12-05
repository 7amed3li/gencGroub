import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";

export const metadata: Metadata = constructMetadata({
  title: "Hamed Mohamed — 3D & AI Dijital Mimari Vaka Çalışması | Creative Dev",
  description:
    "Yazılım mühendisi Hamed Mohamed tarafından geliştirilen etkileşimli 3D ve AI destekli mekânsal mimari konsept stüdyosu ve web teknolojileri vaka çalışması.",
  path: "/construction/case-study",
  ogImage: "/images/hero-construction.png",
  // Same CaseStudyView as /case-study, which is the canonical URL linked
  // from the footer and the project page. This duplicate path stays
  // reachable but out of the index.
  noIndex: true,
});

export default function CaseStudyPage() {
  return <CaseStudyView />;
}

