"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import type { AssemblyStageData, Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";
import { interp, useScrollProgress } from "@/lib/scrollProgress";
import { cn } from "@/lib/utils";

export function AutomotiveAssemblyStory({
  locale,
  t,
  stages,
}: {
  locale: Locale;
  t: UiDictionary["assembly"];
  stages: AssemblyStageData[];
}) {
  const isRtl = locale === "ar";
  const { ref: containerRef, progress } = useScrollProgress<HTMLElement>();
  const activeStage = progress < 0.24 ? 0 : progress < 0.52 ? 1 : progress < 0.76 ? 2 : 3;


  const lowerChassisY = interp(progress, [0, 0.16], [35, 0]);
  const upperHoodDoorY = interp(progress, [0.16, 0.42], [-55, 0]);
  const upperHoodDoorOpacity = interp(
    progress,
    [0.14, 0.34],
    [0.15, 1]
  );

  const scannerLeft = `${interp(progress, [0.5, 0.75], [-10, 105])}%`;
  const scannerOpacity = interp(
    progress,
    [0.48, 0.54, 0.71, 0.76],
    [0, 1, 1, 0]
  );

  const closedCarClip = `polygon(0% 0%, ${interp(progress, [0.74, 0.92], [0, 100])}% 0%, ${interp(progress, [0.74, 0.92], [0, 100])}% 100%, 0% 100%)`;
  const imageZoom = interp(progress, [0, 0.5, 1], [1.03, 1, 1.04]);

  const currentStage = stages[activeStage];

  return (
    <section
      id="otomotiv-montaj-hikayesi"
      ref={containerRef}
      aria-label={locale === "ar" ? "تجميع سيارات AutoClub Merter" : locale === "en" ? "AutoClub Merter automotive assembly" : "AutoClub Merter otomotiv montajı"}
      className="relative h-[210vh] lg:h-[260vh] bg-[#45483F] text-[#F3F0E8] border-b border-[#69715F]/40"
    >
      {/* Sticky Viewport: Smooth scroll scrubbing on both mobile and desktop */}
      <div className="sticky top-14 sm:top-16 lg:top-0 h-[calc(100dvh-3.5rem)] lg:h-[100dvh] w-full overflow-hidden flex items-center py-2 sm:py-4 lg:py-0">
        <div className="container-editorial relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-12 items-center">
            {/* Narrative Column */}
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-3 sm:space-y-5">
              {/* Sleek 4-Step Progress Indicator (Synchronized with scroll automatically) */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeStage;
                  const isPassed = idx <= activeStage;
                  return (
                    <div
                      key={stage.code}
                      className="text-start transition-all duration-300"
                    >
                      <div
                        className={cn(
                          "h-[2px] w-full mb-1 sm:mb-1.5 transition-colors duration-500",
                          isPassed ? "bg-[#F3F0E8]" : "bg-[#A5AA98]/25"
                        )}
                      />
                      <span
                        className={cn(
                          "block text-[10px] sm:text-[11px] uppercase tracking-[0.06em] leading-tight truncate",
                          isActive
                            ? "text-[#F3F0E8] font-semibold"
                            : "text-[#B9BFA9]"
                        )}
                      >
                        {stage.shortLabel}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-1.5 sm:space-y-3">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#B9BFA9]">
                  AutoClub Merter · {t.stageLabel} {currentStage.code}
                </p>
                <h2 className="font-display-editorial text-xl sm:text-3xl lg:text-5xl text-[#F3F0E8] leading-[1.12]">
                  {currentStage.title}
                </h2>
                <p className="text-xs sm:text-base text-[#D8D3C7] font-light leading-relaxed max-w-lg line-clamp-3 sm:line-clamp-none">
                  {currentStage.description}
                </p>
              </div>

              <div className="pt-0.5 sm:pt-2">
                <Link prefetch={false}
                  href={`/${locale}/automotive`}
                  className="inline-flex items-center gap-2 border-b border-[#F3F0E8]/40 pb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#F3F0E8] hover:border-[#F3F0E8] transition-colors"
                >
                  <span>{t.autoCta}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </div>

            {/* 4K Layered Automotive Stage */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div
                dir="ltr"
                className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#69715F]/40 bg-[#353830] shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #A5AA98 1px, transparent 1px), linear-gradient(to bottom, #A5AA98 1px, transparent 1px)",
                    backgroundSize: "2.5rem 2.5rem",
                  }}
                />

                <div
                  style={{ transform: `scale(${imageZoom})` }}
                  className="relative w-full h-full"
                >
                  {/* LAYER 1: BASE CHASSIS */}
                  <div
                    style={{ transform: `translateY(${lowerChassisY}px)` }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src="/images/exploded-automotive-4k.jpg"
                      alt={locale === "ar" ? "هيكل السيارة وأجزاؤها السفلية" : locale === "en" ? "Automotive chassis and underbody" : "Otomotiv Şasi ve Altyapı"}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      quality={60}
                      className="object-cover object-center"
                    />
                  </div>

                  {/* LAYER 2: UPPER PANELS & DOORS */}
                  <div
                    style={{
                      transform: `translateY(${upperHoodDoorY}px)`,
                      opacity: upperHoodDoorOpacity,
                    }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src="/images/exploded-automotive-4k.jpg"
                      alt={locale === "ar" ? "أعمال الهيكل وألواح جسم السيارة" : locale === "en" ? "Bodywork and body panels" : "Kaporta ve Gövde Panelleri"}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      quality={60}
                      className="object-cover object-center"
                    />
                  </div>

                  {/* STAGE 3 SCANNER HUD BEAM */}
                  <div
                    style={{
                      left: scannerLeft,
                      opacity: scannerOpacity,
                    }}
                    className="pointer-events-none absolute top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-[#E8E4DA]/40 to-transparent z-20"
                  >
                    <div className="h-full w-[2px] bg-[#F3F0E8] mx-auto shadow-[0_0_15px_#F3F0E8]" />
                  </div>

                  {/* STAGE 4 COMPLETE ASSEMBLED CAR */}
                  <div
                    style={{ clipPath: closedCarClip }}
                    className="absolute inset-0 w-full h-full z-10"
                  >
                    <Image
                      src="/images/hero-automotive.png"
                      alt={locale === "ar" ? "تسليم AutoClub Merter بلا عيوب" : locale === "en" ? "AutoClub Merter flawless delivery" : "AutoClub Merter Kusursuz Teslimat"}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      quality={60}
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Dynamic SVG Leader Arrows */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <marker
                        id="arrowHead"
                        viewBox="0 0 10 10"
                        refX="6"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 8 5 L 0 9 z" fill="#F3F0E8" />
                      </marker>
                    </defs>

                    {currentStage.callouts.map((c) => {
                      const endX =
                        c.cardAlign === "right" ? c.elbowX + 6 : c.elbowX - 6;
                      return (
                        <g key={c.id}>
                          <polyline
                            key={`line-${c.id}`}
                            points={`${endX},${c.elbowY} ${c.elbowX},${c.elbowY} ${c.targetX},${c.targetY}`}
                            fill="none"
                            stroke="#F3F0E8"
                            strokeWidth="0.45"
                            markerEnd="url(#arrowHead)"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* HTML Target Pins */}
                  <div className="pointer-events-none absolute inset-0 z-30">
                    {currentStage.callouts.map((c) => {
                      const badgeLeft =
                        c.cardAlign === "right" ? c.elbowX + 6 : c.elbowX - 6;
                      return (
                        <React.Fragment key={c.id}>
                          <div
                            style={{
                              left: `${c.targetX}%`,
                              top: `${c.targetY}%`,
                            }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-sm bg-[#F3F0E8] text-[#45483F] text-[9px] sm:text-[10px] font-mono font-bold shadow-md border border-[#45483F]"
                          >
                            {c.num}
                          </div>

                          <div
                            dir={isRtl ? "rtl" : "ltr"}
                            style={{
                              left: `${badgeLeft}%`,
                              top: `${c.elbowY}%`,
                            }}
                            className={cn(
                              "hidden md:block absolute -translate-y-1/2 bg-[#353830]/95 backdrop-blur-md border border-[#F3F0E8]/35 px-3 py-1.5 shadow-md max-w-[230px]",
                              c.cardAlign === "left" ? "-translate-x-full" : ""
                            )}
                          >
                            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#F3F0E8] leading-snug">
                              {c.num} · {c.title}
                            </p>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Complete 3-Part Automotive Legend Strip (Desktop) */}
              <div className="hidden sm:grid grid-cols-3 gap-2 pt-2.5">
                {currentStage.callouts.map((c) => (
                  <div
                    key={c.id}
                    className="bg-[#353830] border border-[#69715F]/40 px-3 py-2 flex items-start gap-2.5"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#E8E4DA] text-[#45483F] text-[10px] font-mono font-bold border border-[#D8D3C7]">
                      {c.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#F3F0E8] leading-snug">
                        {c.title}
                      </p>
                      <p className="text-[10px] text-[#B9BFA9] leading-snug mt-0.5">
                        {c.spec}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Compact Callout Badges (Single sleek row) */}
              <div className="sm:hidden flex items-center justify-between gap-1.5 pt-2">
                {currentStage.callouts.map((c) => (
                  <div
                    key={c.id}
                    className="flex-1 bg-[#353830] border border-[#69715F]/40 px-2 py-1.5 flex items-center gap-1.5 min-w-0"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-[#E8E4DA] text-[#45483F] text-[9px] font-mono font-bold border border-[#D8D3C7]">
                      {c.num}
                    </span>
                    <p className="text-[10px] font-semibold text-[#F3F0E8] leading-tight truncate">
                      {c.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
