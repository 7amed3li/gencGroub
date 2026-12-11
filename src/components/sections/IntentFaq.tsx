"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { IntentFaqBlock } from "@/content/intentFaq";
import type { Locale } from "@/content/siteData";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/** Visible questions with matching FAQPage structured data. */
export function IntentFaq({
  content,
  headingId,
}: {
  content: Record<Locale, IntentFaqBlock>;
  headingId: string;
}) {
  const { locale } = useLanguage();
  const block = content[locale] || content.tr;

  return (
    <section aria-labelledby={headingId} className="section-padding bg-[#F3F0E8] border-t border-[#D8D3C7]">
      <div className="container-editorial">
        <p className="text-xs uppercase tracking-[0.22em] text-[#69715F] mb-3">
          {block.overline}
        </p>
        <h2
          id={headingId}
          className="font-display-editorial text-4xl sm:text-5xl text-[#45483F] max-w-3xl"
        >
          {block.headline}
        </h2>
        <div className="mt-12 max-w-4xl">
          <FaqAccordion items={block.items} idPrefix={headingId} />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: block.items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
      </div>
    </section>
  );
}
