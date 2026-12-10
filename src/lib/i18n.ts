import type { Locale } from "@/content/siteData";

export const LOCALES: Locale[] = ["tr", "en", "ar"];
export const DEFAULT_LOCALE: Locale = "tr";
export const LOCALE_COOKIE = "genc_group_locale";

export function isLocale(value: string): value is Locale {
  return (LOCALES as string[]).includes(value);
}

/** Locale-prefixed path. localePath("en", "/about") -> "/en/about"; home -> "/en". */
export function localePath(locale: Locale, path = "/"): string {
  if (path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

export const OG_LOCALE: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  ar: "ar_EG",
};
