"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/content/siteData";

interface Chapter {
  id: string;
  roman: string;
  label: string;
}

/** Top progress hairline (CSS scroll timeline) + side chapter navigator. */
export function StoryProgressSpine({
  chapters,
  locale,
}: {
  chapters: readonly Chapter[];
  locale: Locale;
}) {
  const isRtl = locale === "ar";
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const viewportMiddle = window.scrollY + window.innerHeight * 0.42;
      let currentIdx = 0;
      chapters.forEach((chapter, idx) => {
        const el = document.getElementById(chapter.id);
        if (el && viewportMiddle >= el.offsetTop) currentIdx = idx;
      });
      setActiveChapter(currentIdx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [chapters]);

  return (
    <>
      <div
        className={cn(
          "story-progress-line fixed top-0 left-0 right-0 z-[60] h-[2px] bg-[#A5AA98]",
          isRtl ? "origin-right" : "origin-left"
        )}
        aria-hidden="true"
      />
      <aside
        aria-label={locale === "ar" ? "التنقل بين الأقسام" : locale === "en" ? "Story navigation" : "Bölüm gezinmesi"}
        className={cn(
          "fixed top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3 pointer-events-auto",
          isRtl ? "left-6 items-start" : "right-6 items-end"
        )}
      >
        {chapters.map((chapter, idx) => {
          const isActive = activeChapter === idx;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`${chapter.roman}: ${chapter.label}`}
              className="group flex items-center gap-3 py-1 focus:outline-none"
            >
              <span
                className={cn(
                  "text-[10px] uppercase tracking-[0.2em] transition-all duration-500 px-2 py-0.5",
                  isActive
                    ? "opacity-100 translate-x-0 bg-[#45483F] text-[#F3F0E8]"
                    : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#F3F0E8]/90 text-[#45483F]"
                )}
              >
                {chapter.roman}, {chapter.label}
              </span>
              <span
                className={cn(
                  "block h-[1px] transition-all duration-500",
                  isActive
                    ? "w-8 bg-[#4F5747]"
                    : "w-3 bg-[#A5AA98]/70 group-hover:w-6 group-hover:bg-[#45483F]"
                )}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
