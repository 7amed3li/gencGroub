import { headers } from "next/headers";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/content/siteData";

const COPY: Record<
  Locale,
  { title: string; body: string; home: string; automotive: string; construction: string; contact: string }
> = {
  tr: {
    title: "Aradığınız Sayfa Mevcut Değil.",
    body: "Ulaşmaya çalıştığınız adres taşınmış veya kaldırılmış olabilir. Dilerseniz aşağıdaki bölümlerden devam edin.",
    home: "Ana Sayfaya Dön",
    automotive: "AutoClub Merter",
    construction: "Genç Group İnşaat",
    contact: "İletişim",
  },
  en: {
    title: "This Page Does Not Exist.",
    body: "The address you tried may have moved or been removed. You can continue from one of the sections below.",
    home: "Back to Home",
    automotive: "AutoClub Merter",
    construction: "Genç Group Construction",
    contact: "Contact",
  },
  ar: {
    title: "هذه الصفحة غير موجودة.",
    body: "ربما نُقل العنوان الذي حاولت الوصول إليه أو حُذف. يمكنك المتابعة من أحد الأقسام التالية.",
    home: "العودة إلى الرئيسية",
    automotive: "AutoClub Merter",
    construction: "Genç Group للإنشاءات",
    contact: "تواصل معنا",
  },
};

export default async function GlobalNotFound() {
  const headerLocale = (await headers()).get("x-locale");
  const locale: Locale = headerLocale && isLocale(headerLocale) ? headerLocale : "tr";
  const t = COPY[locale];
  const linkStyle: React.CSSProperties = {
    display: "inline-block",
    padding: "12px 20px",
    border: "1px solid #45483F",
    color: "#45483F",
    textDecoration: "none",
    fontSize: 14,
  };
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <title>{`${t.title} | Genç Group`}</title>
        <meta name="robots" content="noindex, follow" />
      </head>
      <body style={{ margin: 0, background: "#F3F0E8", color: "#45483F", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 760, margin: "0 auto", padding: "96px 24px" }}>
          <p style={{ letterSpacing: "0.2em", fontSize: 12, color: "#4F5747" }}>404</p>
          <h1 style={{ fontSize: 44, lineHeight: 1.15, margin: "16px 0" }}>{t.title}</h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4F5747", marginBottom: 36 }}>{t.body}</p>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href={`/${locale}`} style={{ ...linkStyle, background: "#45483F", color: "#F3F0E8" }}>{t.home}</a>
            <a href={`/${locale}/automotive`} style={linkStyle}>{t.automotive}</a>
            <a href={`/${locale}/construction`} style={linkStyle}>{t.construction}</a>
            <a href={`/${locale}/contact`} style={linkStyle}>{t.contact}</a>
          </nav>
        </main>
      </body>
    </html>
  );
}
