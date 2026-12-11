"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  MenuIcon,
  CloseIcon,
  InstagramIcon,
  PhoneIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  ArrowDownIcon,
  CheckIcon,
  FlagTrIcon,
  FlagEnIcon,
  FlagArIcon,
} from "@/components/ui/Icons";
import { BRAND_INFO } from "@/content/brand";
import type { Locale } from "@/content/siteData";
import { LOCALES as LOCALE_CODES, LOCALE_COOKIE } from "@/lib/i18n";
import type { UiDictionary } from "@/content/dictionary";
import { cn } from "@/lib/utils";

const LOCALES: {
  code: Locale;
  label: string;
  fullName: string;
  Flag: React.ComponentType<{ className?: string }>;
}[] = [
  { code: "tr", label: "TR", fullName: "Türkçe", Flag: FlagTrIcon },
  { code: "en", label: "EN", fullName: "English", Flag: FlagEnIcon },
  { code: "ar", label: "AR", fullName: "العربية", Flag: FlagArIcon },
];

export function Navbar({
  locale,
  nav,
}: {
  locale: Locale;
  nav: UiDictionary["nav"];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const t = { nav };
  const setLocale = (next: Locale) => {
    try {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
      window.localStorage.setItem(LOCALE_COOKIE, next);
    } catch {
      // ignore storage errors
    }
    const segments = (pathname || "/").split("/").filter(Boolean);
    if (segments.length && (LOCALE_CODES as string[]).includes(segments[0])) {
      segments[0] = next;
    } else {
      segments.unshift(next);
    }
    router.push(`/${segments.join("/")}`);
  };
  const [scrolled, setScrolled] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const currentLocaleObj =
    LOCALES.find((l) => l.code === locale) || LOCALES[0];
  const ActiveFlag = currentLocaleObj.Flag;

  const PRIMARY_NAV = [
    {
      label: t.nav.automotive,
      sublabel: t.nav.automotiveSub,
      href: "/automotive",
    },
    {
      label: t.nav.construction,
      sublabel: t.nav.constructionSub,
      href: "/construction",
    },
    {
      label: t.nav.about,
      sublabel: t.nav.aboutSub,
      href: "/about",
    },
    {
      label: t.nav.contact,
      sublabel: t.nav.contactSub,
      href: "/contact",
    },
  ];

  const pathWithoutLocale = pathname.replace(/^\/(tr|en|ar)(?=\/|$)/, "") || "/";
  const isHeroPage =
    pathWithoutLocale === "/" ||
    pathWithoutLocale === "/automotive" ||
    pathWithoutLocale === "/construction" ||
    pathWithoutLocale.startsWith("/construction/case-study") ||
    pathWithoutLocale === "/case-study";
  const useLightTextOnHero = isHeroPage && !scrolled && !overlayOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOverlayOpen(false);
    setLangMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOverlayOpen(false);
        setLangMenuOpen(false);
      }
    };
    if (overlayOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [overlayOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          overlayOpen
            ? "bg-[#45483F] text-[#F3F0E8] border-b border-[#69715F]/40 py-5"
            : scrolled
              ? "bg-[#F3F0E8]/95 backdrop-blur-md border-b border-[#D8D3C7] py-3.5 text-[#45483F]"
              : useLightTextOnHero
                ? "bg-transparent border-b border-[#D8D3C7]/20 py-5 text-[#F3F0E8]"
                : "bg-[#F3F0E8]/90 backdrop-blur-sm border-b border-[#D8D3C7] py-5 text-[#45483F]"
        )}
      >
        <div className="container-editorial flex items-center justify-between gap-3 sm:gap-6">
          {/* Pure Editorial Wordmark */}
          <Link prefetch={false}
            href={`/${locale}`}
            className="focus:outline-none group shrink-0"
            aria-label="Genç Group"
          >
            <span
              className={cn(
                "font-display-editorial text-xl sm:text-[1.6rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                overlayOpen || useLightTextOnHero
                  ? "text-[#F3F0E8]"
                  : "text-[#45483F]"
              )}
            >
              {BRAND_INFO.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={locale === "ar" ? "التنقل الرئيسي" : locale === "en" ? "Primary navigation" : "Ana gezinme"}
            className="hidden lg:flex items-center gap-10"
          >
            {PRIMARY_NAV.slice(0, 3).map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(`/${locale}${item.href}`);

              return (
                <Link prefetch={false}
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    "group relative py-1 text-xs font-medium tracking-[0.16em] uppercase transition-colors",
                    overlayOpen || useLightTextOnHero
                      ? isActive
                        ? "text-[#F3F0E8]"
                        : "text-[#D8D3C7] hover:text-[#F3F0E8]"
                      : isActive
                        ? "text-[#45483F]"
                        : "text-[#4F5747] hover:text-[#45483F]"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-[1px] transition-all duration-300",
                      overlayOpen || useLightTextOnHero
                        ? "bg-[#F3F0E8]"
                        : "bg-[#45483F]",
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Action, Single Language Switcher Button & Menu Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* ONE Single Language Button with Dropdown */}
            <div ref={langMenuRef} dir="ltr" className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={`${currentLocaleObj.label}, ${locale === "ar" ? "اختيار اللغة" : locale === "en" ? "Language selection" : "Dil seçimi"}`}
                className={cn(
                  "inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] border transition-colors cursor-pointer",
                  overlayOpen || useLightTextOnHero
                    ? "border-[#D8D3C7]/45 bg-[#353830]/75 text-[#F3F0E8] hover:border-[#F3F0E8]"
                    : "border-[#D8D3C7] bg-[#E8E4DA] text-[#45483F] hover:border-[#45483F]"
                )}
              >
                <ActiveFlag className="h-3.5 w-5 shrink-0 rounded-[1px] shadow-xs" />
                <span>{currentLocaleObj.label}</span>
                <ArrowDownIcon
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    langMenuOpen ? "rotate-180" : ""
                  )}
                />
              </button>

              <>{langMenuOpen && (
                  <div
                    role="listbox"
                    className="absolute right-0 mt-2 w-40 border border-[#D8D3C7] bg-[#F3F0E8] text-[#45483F] shadow-xl py-1 z-50 animate-[fade-up_0.18s_ease_both]"
                  >
                    {LOCALES.map(({ code, label, fullName, Flag }) => {
                      const active = locale === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setLocale(code);
                            setLangMenuOpen(false);
                          }}
                          className={cn(
                            "w-full flex items-center justify-between px-3.5 py-2.5 text-xs transition-colors cursor-pointer",
                            active
                              ? "bg-[#E8E4DA] text-[#45483F] font-semibold"
                              : "text-[#4F5747] hover:bg-[#E8E4DA]/60 hover:text-[#45483F]"
                          )}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Flag className="h-3.5 w-5 shrink-0 rounded-[1px] shadow-xs" />
                            <span
                              style={
                                code === "ar"
                                  ? {
                                      fontFamily:
                                        "var(--font-arabic), var(--font-sans)",
                                    }
                                  : undefined
                              }
                            >
                              {fullName}
                            </span>
                          </span>
                          {active ? (
                            <CheckIcon className="h-3.5 w-3.5 text-[#45483F]" />
                          ) : (
                            <span className="text-[10px] uppercase text-[#4F5747]">
                              {label}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}</>
            </div>

            <Link prefetch={false}
              href={`/${locale}/contact`}
              className={cn(
                "hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                overlayOpen || useLightTextOnHero
                  ? "bg-[#F3F0E8] text-[#45483F] hover:bg-[#D8D3C7]"
                  : "bg-[#45483F] text-[#F3F0E8] hover:bg-[#4F5747]"
              )}
            >
              <span>{t.nav.contact}</span>
              <ArrowRightIcon className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>

            <button
              type="button"
              onClick={() => setOverlayOpen((prev) => !prev)}
              aria-expanded={overlayOpen}
              aria-controls="fullscreen-navigation-overlay"
              aria-label={overlayOpen ? t.nav.close : t.nav.menu}
              className={cn(
                "lg:hidden inline-flex items-center gap-2 py-1.5 text-xs uppercase tracking-[0.18em] transition-colors",
                overlayOpen || useLightTextOnHero
                  ? "text-[#F3F0E8]"
                  : "text-[#45483F] hover:text-[#4F5747]"
              )}
            >
              <span className="hidden sm:inline text-[11px] font-medium">
                {overlayOpen ? t.nav.close : t.nav.menu}
              </span>
              {overlayOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Overlay Navigation in Deep Olive (#45483F) */}
      <>{overlayOpen && (
          <div
            id="fullscreen-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={locale === "ar" ? "التنقل في الموقع" : locale === "en" ? "Site navigation" : "Site gezinmesi"}
            className="fixed inset-0 z-40 bg-[#45483F] text-[#F3F0E8] pt-28 pb-12 overflow-y-auto animate-[fade-in_0.35s_ease_both]"
          >
            <div className="container-editorial min-h-[calc(100vh-10rem)] flex flex-col justify-between">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
                <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-[#A5AA98]/25">
                  {PRIMARY_NAV.map((item) => (
                    <Link prefetch={false}
                      key={item.href}
                      href={`/${locale}${item.href}`}
                      onClick={() => setOverlayOpen(false)}
                      className="group flex items-baseline justify-between py-6 sm:py-7 transition-colors hover:text-[#D8D3C7]"
                    >
                      <span className="font-display-editorial text-4xl sm:text-6xl font-normal tracking-tight text-[#F3F0E8]">
                        {item.label}
                      </span>
                      <span className="text-sm text-[#B9BFA9]">
                        {item.sublabel}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-center space-y-10">
                  <div className="space-y-3">
                    <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B9BFA9]">
                      AutoClub Merter
                    </h3>
                    <a
                      href={BRAND_INFO.automotiveDivision.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Google Haritalar'da Aç (AutoClub Merter)"
                      className="group flex items-start gap-2 text-sm text-[#D8D3C7] hover:text-[#F3F0E8] leading-relaxed transition-colors"
                    >
                      <MapPinIcon className="h-4 w-4 shrink-0 text-[#B9BFA9] mt-1 group-hover:text-[#F3F0E8]" />
                      <span className="group-hover:underline underline-offset-4">
                        {BRAND_INFO.automotiveDivision.address}
                      </span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#B9BFA9] mt-1 opacity-70 group-hover:opacity-100" />
                    </a>
                    <div className="pt-2 flex flex-col gap-2.5 text-sm">
                      <a
                        href={BRAND_INFO.automotiveDivision.phoneHref}
                        dir="ltr"
                        className="inline-flex items-center gap-2 text-[#F3F0E8] hover:text-[#D8D3C7]"
                      >
                        <PhoneIcon className="h-4 w-4 text-[#B9BFA9]" />
                        <span>{BRAND_INFO.automotiveDivision.phoneDisplay}</span>
                      </a>
                      <a
                        href={BRAND_INFO.automotiveDivision.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="AutoClub Merter Instagram"
                        className="inline-flex items-center gap-2 text-[#D8D3C7] hover:text-[#F3F0E8]"
                      >
                        <InstagramIcon className="h-4 w-4 text-[#B9BFA9]" />
                        <span>Instagram</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#B9BFA9]" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#A5AA98]/25 pt-8">
                    <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B9BFA9]">
                      Genç Group İnşaat
                    </h3>
                    <a
                      href={BRAND_INFO.constructionDivision.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Google Haritalar'da Aç (Genç İnşaat)"
                      className="group flex items-start gap-2 text-sm text-[#D8D3C7] hover:text-[#F3F0E8] leading-relaxed transition-colors"
                    >
                      <MapPinIcon className="h-4 w-4 shrink-0 text-[#B9BFA9] mt-1 group-hover:text-[#F3F0E8]" />
                      <span className="group-hover:underline underline-offset-4">
                        {BRAND_INFO.constructionDivision.address}
                      </span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#B9BFA9] mt-1 opacity-70 group-hover:opacity-100" />
                    </a>
                    <p className="text-xs text-[#B9BFA9] leading-relaxed pt-1">
                      {t.nav.constructionNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}</>
    </>
  );
}
