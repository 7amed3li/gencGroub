import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { ArchitecturalCornerTicks } from "@/components/ui/StoryScrollArchitecture";
import type { AutomotiveService, Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";
import { cn } from "@/lib/utils";

const DETAIL_LABEL = {
  tr: "Hizmet Detayları",
  en: "Service Details",
  ar: "تفاصيل الخدمة",
} as const;

interface ServiceEditorialBlockProps {
  service: AutomotiveService;
  reversed?: boolean;
  locale: Locale;
  t: UiDictionary;
}

export function ServiceEditorialBlock({
  service,
  reversed = false,
  locale,
  t,
}: ServiceEditorialBlockProps) {

  return (
    <article
      id={service.slug}
      className="group scroll-mt-28 py-16 lg:py-24 border-b border-[#D8D3C7] last:border-b-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div
          className={cn(
            "lg:col-span-7",
            reversed ? "lg:order-2" : "lg:order-1"
          )}
        >
          <div className="luxury-image-frame is-revealed relative aspect-[16/11] w-full overflow-hidden bg-[#D8D3C7]">
            <ArchitecturalCornerTicks light />
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        <div
          className={cn(
            "lg:col-span-5 space-y-6",
            reversed ? "lg:order-1" : "lg:order-2"
          )}
        >
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-[#4F5747]">
              {service.index} · {service.titleEn}
            </p>
            <h2 className="font-display-editorial text-4xl sm:text-5xl text-[#45483F]">
              {service.title}
            </h2>
            <p className="text-sm text-[#4F5747] pt-1">{service.subtitle}</p>
          </div>

          <p className="text-base text-[#45483F] font-light leading-relaxed">
            {service.description}
          </p>

          <ul className="space-y-2.5 pt-2 border-t border-[#D8D3C7]">
            {service.technicalApproach.map((step) => (
              <li
                key={step}
                className="flex items-start gap-3 text-sm text-[#4F5747]"
              >
                <CheckIcon className="h-4 w-4 text-[#45483F] shrink-0 mt-1" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 flex flex-wrap gap-x-8 gap-y-3">
            <Link prefetch={false}
              href={`/tr/automotive/services/${service.slug}`}
              className="link-editorial"
            >
              <span>{DETAIL_LABEL[locale]}</span>
              <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
            </Link>
            {service.slug === "oto-boya" && (
              <Link prefetch={false}
                href={`/tr/automotive/services/ppf-seramik-kaplama`}
                className="link-editorial"
              >
                <span>{locale === "ar" ? "أفلام الحماية PPF والسيراميك" : locale === "en" ? "PPF and Ceramic Coating" : "PPF & Seramik Kaplama"}</span>
                <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
              </Link>
            )}
            <Link prefetch={false}
              href={`/${locale}/contact?division=automotive&service=${service.slug}`}
              className="link-editorial"
            >
              <span>{t.automotivePage.bookServiceCta}</span>
              <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
