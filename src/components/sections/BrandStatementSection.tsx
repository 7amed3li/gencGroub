import React from "react";
import { EditorialReveal } from "@/components/ui/StoryScrollArchitecture";
import type { Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";

export function BrandStatementSection({ locale, t }: { locale: Locale; t: UiDictionary }) {

  return (
    <section
      id="bolum-manifesto"
      aria-label={locale === "ar" ? "أخلاقيات الجودة في Genç Group" : locale === "en" ? "Genç Group quality ethos" : "Genç Group kalite anlayışı"}
      className="relative py-28 sm:py-32 lg:py-36 bg-[#45483F] text-[#F3F0E8] border-b border-[#69715F]/30 overflow-hidden"
    >
      {/* Single Clean Architectural Watermark - Exactly like Desktop, Proportioned & Visible */}
      <div
        aria-hidden="true"
        dir="ltr"
        className="brand-bg-drift pointer-events-none select-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display-editorial text-[12vw] sm:text-[11vw] lg:text-[9vw] leading-none text-[#F3F0E8]/[0.055] tracking-tight will-change-transform"
      >
        GENÇ GROUP, AUTOCLUB MERTER, GENÇ GROUP İNŞAAT, GENÇ GROUP , 
      </div>

      {/* Foreground Editorial Quote */}
      <div className="container-editorial relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[#B9BFA9] mb-6">
          {t.manifesto.overline}
        </p>

        <blockquote className="font-display-editorial text-3xl sm:text-5xl lg:text-6xl text-[#F3F0E8] leading-[1.15] sm:leading-[1.12]">
          <EditorialReveal>
            <span className="block">{t.manifesto.line1}</span>
          </EditorialReveal>
          <EditorialReveal delay={0.12}>
            <span className="block mt-2 sm:mt-3">
              {t.manifesto.line2}
            </span>
          </EditorialReveal>
        </blockquote>
      </div>
    </section>
  );
}
