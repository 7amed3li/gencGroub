import { NextRequest, NextResponse } from "next/server";
import { LOCALES, DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "@/lib/i18n";

/**
 * Every page lives under a locale prefix (/tr, /en, /ar) so each language
 * has its own indexable URL. Requests without a prefix (old indexed URLs
 * included) 301-redirect to the visitor's saved locale, default Turkish.
 */
const LEGACY_TR_SLUGS: Record<string, string> = {
  "/iletisim": "/tr/contact",
  "/hakkimizda": "/tr/about",
  "/projeler": "/tr/construction/projects",
  "/insaat": "/tr/construction",
  "/otomotiv": "/tr/automotive",
  "/hizmetler": "/tr/automotive/services",
  "/projects": "/tr/construction/projects",
  "/tr/projects": "/tr/construction/projects",
  "/en/projects": "/en/construction/projects",
  "/ar/projects": "/ar/construction/projects",
  "/tr/projeler": "/tr/construction/projects",
  "/tr/iletisim": "/tr/contact",
  "/tr/hakkimizda": "/tr/about",
  "/contact-us": "/tr/contact",
  "/en/contact-us": "/en/contact",
  "/ar/contact-us": "/ar/contact",
  "/tr/contact-us": "/tr/contact",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const legacy = LEGACY_TR_SLUGS[pathname.replace(/\/$/, "") || "/"];
  if (legacy) {
    const url = request.nextUrl.clone();
    url.pathname = legacy;
    return NextResponse.redirect(url, 301);
  }
  const first = pathname.split("/").filter(Boolean)[0];
  if (first && isLocale(first)) {
    // Lets the localized not-found page know which language to render.
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", first);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = saved && isLocale(saved) ? saved : DEFAULT_LOCALE;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
