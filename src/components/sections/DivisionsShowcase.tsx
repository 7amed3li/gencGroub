import React from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, InstagramIcon } from "@/components/ui/Icons";
import {
  ParallaxImageWindow,
  EditorialReveal,
} from "@/components/ui/StoryScrollArchitecture";
import { BRAND_INFO } from "@/content/brand";
import type { AutomotiveService } from "@/content/siteData";
import type { Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";

export function DivisionsShowcase({
  locale,
  t,
  services,
}: {
  locale: Locale;
  t: UiDictionary;
  services: AutomotiveService[];
}) {

  return (
    <section
      id="bolum-uzmanlik"
      aria-label={locale === "ar" ? "قطاعات Genç Group" : locale === "en" ? "Genç Group divisions" : "Genç Group bölümleri"}
      className="bg-[#F3F0E8] text-[#45483F]"
    >
      {/* AUTOMOTIVE DIVISION */}
      <div className="section-padding border-b border-[#D8D3C7]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-1 lg:order-2">
              <ParallaxImageWindow
                src="/images/atelier/amg-gle-coupe-landscape.jpg"
                alt="AutoClub Merter, Mercedes-AMG GLE Coupe LED Studio"
                aspectClassName="aspect-[16/10] sm:aspect-[16/11]"
                parallaxStrength={8}
              />
            </div>

            <div
              className="lg:col-span-5 order-2 lg:order-1 space-y-5 sm:space-y-6"
            >
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4F5747]">
                {t.divisions.autoOverline}
              </p>

              <EditorialReveal>
                <h2 className="font-display-editorial text-3xl sm:text-5xl lg:text-6xl text-[#45483F]">
                  AutoClub Merter
                </h2>
              </EditorialReveal>

              <p className="text-sm sm:text-base text-[#4F5747] font-light leading-relaxed">
                {t.divisions.autoBody}
              </p>

              <div className="divide-y divide-[#D8D3C7] border-t border-b border-[#D8D3C7]">
                {services.map((service) => (
                  <div
                    key={service.id}
                  >
                    <Link prefetch={false}
                      href={`/tr/automotive/services/${service.slug}`}
                      className="group flex items-center justify-between gap-4 py-3.5 sm:py-4 transition-colors hover:text-[#4F5747]"
                    >
                      <div className="min-w-0">
                        <span className="font-display-editorial text-xl sm:text-2xl block text-[#45483F] leading-snug">
                          {service.title}
                        </span>
                        <span className="text-xs text-[#4F5747] block mt-0.5">
                          {service.subtitle}
                        </span>
                      </div>
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-[#4F5747] transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180" />
                    </Link>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <Link prefetch={false}
                  href={`/${locale}/automotive`}
                  className="btn-olive-primary justify-between sm:justify-center w-full sm:w-auto"
                >
                  <span>{t.divisions.autoCta}</span>
                  <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
                </Link>

                <a
                  href={BRAND_INFO.automotiveDivision.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AutoClub Merter Instagram"
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 py-2 text-xs uppercase tracking-[0.14em] text-[#4F5747] hover:text-[#45483F] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Instagram</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONSTRUCTION DIVISION */}
      <div className="section-padding bg-[#E8E4DA] text-[#45483F] border-b border-[#D8D3C7]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-1">
              <ParallaxImageWindow
                src="/images/architecture-limestone.jpg"
                alt="Genç Group İnşaat"
                aspectClassName="aspect-[16/10] sm:aspect-[16/11]"
                parallaxStrength={8}
              />
            </div>

            <div
              className="lg:col-span-5 order-2 space-y-5 sm:space-y-6"
            >
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4F5747]">
                {t.divisions.consOverline}
              </p>

              <EditorialReveal>
                <h2 className="font-display-editorial text-3xl sm:text-5xl lg:text-6xl text-[#45483F]">
                  Genç Group İnşaat
                </h2>
              </EditorialReveal>

              <p className="text-sm sm:text-base text-[#4F5747] font-light leading-relaxed">
                {t.divisions.consBody}
              </p>

              <p className="text-xs sm:text-sm text-[#4F5747] leading-relaxed pt-4 sm:pt-5 border-t border-[#D8D3C7]">
                {t.divisions.consSubBody}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <Link prefetch={false}
                  href={`/${locale}/construction`}
                  className="btn-olive-primary justify-between sm:justify-center w-full sm:w-auto"
                >
                  <span>{t.divisions.consCta}</span>
                  <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link prefetch={false}
                  href={`/${locale}/construction/projects`}
                  className="link-editorial self-center sm:self-auto"
                >
                  <span>{t.divisions.consSecondaryCta}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
