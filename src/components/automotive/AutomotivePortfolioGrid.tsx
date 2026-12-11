"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ArchitecturalCornerTicks } from "@/components/ui/StoryScrollArchitecture";
import type { AutomotivePortfolioItem, Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";

const LuxuryLightboxModal = dynamic(
  () => import("@/components/ui/LuxuryLightboxModal").then((m) => m.LuxuryLightboxModal),
  { ssr: false }
);

export function AutomotivePortfolioGrid({
  locale,
  t,
  portfolioItems,
}: {
  locale: Locale;
  t: UiDictionary;
  portfolioItems: AutomotivePortfolioItem[];
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  return (
    <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {portfolioItems.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col bg-[#E8E4DA]/55 border border-[#D8D3C7] p-4 sm:p-5"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${item.title}, ${item.code}`}
                  className="luxury-image-frame is-revealed relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden bg-[#D8D3C7] mb-4 sm:mb-5 text-left cursor-pointer focus:outline-none"
                >
                  <ArchitecturalCornerTicks light />
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 bg-[#2C2F28]/80 backdrop-blur-sm text-[#F3F0E8] border border-[#F3F0E8]/25 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] transition-colors group-hover:bg-[#45483F]">
                    <span>{item.code}</span>
                    <span>·</span>
                    <span>+</span>
                  </span>
                </button>

                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#4F5747] mb-1.5">
                  {item.category}
                </p>
                <h3 className="font-display-editorial text-2xl sm:text-[1.6rem] text-[#45483F] leading-snug mb-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-start hover:text-[#4F5747] transition-colors"
                  >
                    {item.title}
                  </button>
                </h3>
                <p className="text-xs sm:text-sm text-[#4F5747] leading-relaxed mb-4 sm:mb-5 flex-1">
                  {item.summary}
                </p>

                <div className="pt-3.5 border-t border-[#D8D3C7] flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#4F5747] truncate">
                    {item.operations[0]}
                  </span>

                  <Link prefetch={false}
                    href={`/${locale}/contact?division=automotive`}
                    className="inline-flex items-center gap-1.5 shrink-0 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#45483F] hover:text-[#4F5747]"
                  >
                    <span>{t.selectedWorks.bookAppointment}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
      {lightboxIndex !== null && (
        <LuxuryLightboxModal
          locale={locale}
          items={portfolioItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={(i) => setLightboxIndex(i)}
        />
      )}
    </>
  );
}
