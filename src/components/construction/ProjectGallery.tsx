"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CloseIcon } from "@/components/ui/Icons";
import { ArchitecturalCornerTicks } from "@/components/ui/StoryScrollArchitecture";
import type { Locale } from "@/content/siteData";

export function ProjectGallery({
  images,
  title,
  locale,
}: {
  images: string[];
  title: string;
  locale: Locale;
}) {
  const [active, setActive] = useState<string | null>(null);
  const closeLabel = locale === "ar" ? "إغلاق" : locale === "en" ? "Close" : "Kapat";
  return (
    <>
              {/* 2 columns on mobile, 3 on desktop */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {images.map((img, i) => (
                  <button
                    type="button"
                    key={`${img}-${i}`}
                    aria-label={`${title}, #${String(i + 1).padStart(2, "0")}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#D8D3C7] shadow-sm cursor-zoom-in rounded-sm"
                    onClick={() => setActive(img)}
                  >
                    <ArchitecturalCornerTicks />
                    <Image
                      src={img}
                      alt={`${title}, ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                      quality={60}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-2 end-2 px-1.5 sm:px-2 py-0.5 bg-[#45483F]/80 text-[#F3F0E8] text-[9px] sm:text-[10px] font-mono">
                      #{String(i + 1).padStart(2, "0")}
                    </div>
                  </button>
                ))}
              </div>
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-[fade-in_0.25s_ease_both]"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute top-6 end-6 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-sm transition-colors border border-white/20"
            aria-label={closeLabel}
          >
            <CloseIcon className="h-6 w-6" />
          </button>
          <div
            className="relative max-w-5xl max-h-[88vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <Image
                src={active}
                alt={locale === "ar" ? "عرض معاينة المعرض" : locale === "en" ? "Gallery inspection view" : "Galeri inceleme görünümü"}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
