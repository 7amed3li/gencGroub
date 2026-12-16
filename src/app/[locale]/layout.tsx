import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LazyFloatingConciergeBar } from "@/components/ui/LazyFloatingConciergeBar";
import { UI_DICTIONARY } from "@/content/dictionary";
import { getAutomotiveServices } from "@/content/siteData";
import {
  getAutoClubSchema,
  getGencInsaatSchema,
  getOrganizationSchema,
} from "@/lib/seo";
import { LOCALES, isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@vercel/analytics/next";

// Variable fonts: one file per subset instead of one per weight.
// Arabic is not preloaded; it only downloads on Arabic pages.
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  variable: "--font-cormorant",
  display: "optional",
  preload: false,
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  verification: {
    yandex: "aad829628f1f511d",
    other: {
      "naver-site-verification": "357ffa402bc317c9dbbf5c7a68f1c98270fbd507",
    },
  },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = (
    <>
      <JsonLd data={[getOrganizationSchema(), getAutoClubSchema(), getGencInsaatSchema()]} />
      <Navbar locale={locale} nav={UI_DICTIONARY[locale].nav} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <LazyFloatingConciergeBar locale={locale} />
      <Footer locale={locale} t={UI_DICTIONARY[locale]} services={getAutomotiveServices(locale)} />
    </>
  );

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F3F0E8] text-[#45483F] antialiased">
        <div
          dir={locale === "ar" ? "rtl" : "ltr"}
          lang={locale}
          className="flex min-h-screen flex-col flex-1"
        >
          {locale === "ar" && (
            <link
              rel="preload"
              href="/fonts/noto-kufi-arabic.woff2"
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
          )}
          {content}
          <Analytics />
        </div>
      </body>
    </html>
  );
}
