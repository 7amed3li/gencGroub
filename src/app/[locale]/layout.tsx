import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Kufi_Arabic,
} from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingConciergeBar } from "@/components/ui/FloatingConciergeBar";
import { LanguageProvider } from "@/context/LanguageContext";
import {
  getAutoClubSchema,
  getGencInsaatSchema,
  getOrganizationSchema,
} from "@/lib/seo";
import { LOCALES, isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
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

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoKufiArabic.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F3F0E8] text-[#45483F] antialiased">
        <LanguageProvider initialLocale={locale}>
          {/* Structured data: Organization, AutoClub Merter, and Genç İnşaat entities */}
          <JsonLd data={[getOrganizationSchema(), getAutoClubSchema(), getGencInsaatSchema()]} />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <FloatingConciergeBar />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
