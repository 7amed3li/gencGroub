"use client";

import React, { useState } from "react";
import {
  SuccessCircleIcon,
  SendIcon,
} from "@/components/ui/Icons";
import { BRAND_INFO } from "@/content/brand";
import { track } from "@vercel/analytics";
import type { Locale } from "@/content/siteData";
import type { UiDictionary } from "@/content/dictionary";

/**
 * There is no server-side mail backend yet. Previously the form only simulated
 * a submission and every lead was lost. Until an email/CRM endpoint is set up,
 * the form hands the request off to the real WhatsApp business line.
 */
const AUTO_WHATSAPP_NUMBER = BRAND_INFO.automotiveDivision.whatsappHref.replace(/\D/g, "");
const CONS_WHATSAPP_NUMBER = BRAND_INFO.constructionDivision.whatsappHref.replace(/\D/g, "");

const HANDOFF_NOTE = {
  automotive: {
    tr: "Mesajınız WhatsApp'ta hazırlandı. Talebinizin bize ulaşması için WhatsApp penceresinde \"Gönder\"e dokunun. WhatsApp açılmadıysa bizi 0543 819 30 24 numarasından arayabilirsiniz.",
    en: "Your message has been prepared in WhatsApp. Tap \"Send\" in the WhatsApp window so your request reaches us. If WhatsApp did not open, call us at +90 543 819 30 24.",
    ar: "تم تجهيز رسالتك في واتساب. اضغط \"إرسال\" في نافذة واتساب لتصلنا رسالتك. إذا لم يفتح واتساب، اتصل بنا على ‎+90 543 819 30 24.",
  },
  construction: {
    tr: "Mesajınız WhatsApp'ta hazırlandı. Talebinizin bize ulaşması için WhatsApp penceresinde \"Gönder\"e dokunun. WhatsApp açılmadıysa bizi 0532 600 95 61 numarasından arayabilirsiniz.",
    en: "Your message has been prepared in WhatsApp. Tap \"Send\" in the WhatsApp window so your request reaches us. If WhatsApp did not open, call us at +90 532 600 95 61.",
    ar: "تم تجهيز رسالتك في واتساب. اضغط \"إرسال\" في نافذة واتساب لتصلنا رسالتك. إذا لم يفتح واتساب، اتصل بنا على ‎+90 532 600 95 61.",
  },
} as const;

interface ContactFormValues {
  fullName: string;
  phone: string;
  email: string;
  division: "automotive" | "construction";
  subject: string;
  message: string;
}

interface ContactFormProps {
  locale: Locale;
  t: UiDictionary;
  defaultDivision?: "automotive" | "construction";
  defaultService?: string;
}

export function ContactForm({
  locale,
  t,
  defaultDivision = "automotive",
  defaultService = "",
}: ContactFormProps) {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );

  const [selectedDivision, setSelectedDivision] = useState(defaultDivision);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, boolean>>>({});
  const SUBJECTS: Record<string, Record<Locale, string>> = {
    "kaporta-onarimi": { tr: "Kaporta Onarımı", en: "Bodywork Repair", ar: "إصلاح هيكل السيارة" },
    "oto-boya": { tr: "Oto Boya & Yüzey Koruma", en: "Car Paint and Surface Protection", ar: "طلاء السيارات وحماية الأسطح" },
    "boyasiz-gocuk-duzeltme": { tr: "Boyasız Göçük Düzeltme", en: "Paintless Dent Repair", ar: "إصلاح الصدمات بدون طلاء" },
    "ppf-seramik-kaplama": { tr: "PPF & Seramik Kaplama", en: "PPF and Ceramic Coating", ar: "أفلام الحماية PPF والسيراميك" },
  };
  const defaultSubject = SUBJECTS[defaultService]?.[locale] ?? "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: ContactFormValues = {
      fullName: String(data.get("fullName") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      division: selectedDivision,
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };
    const nextErrors: typeof errors = {
      fullName: values.fullName.length < 2,
      phone: values.phone.length < 8,
      email: values.email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
      subject: values.subject.length < 2,
      message: values.message.length < 6,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    onSubmit(values);
  };

  const onSubmit = (values: ContactFormValues) => {
    const divisionLabel =
      values.division === "automotive" ? "AutoClub Merter" : "Genç Group İnşaat";
    const text = [
      `Web sitesi iletişim formu, ${divisionLabel}`,
      `Ad Soyad: ${values.fullName}`,
      `Telefon: ${values.phone}`,
      values.email ? `E-posta: ${values.email}` : null,
      `Konu: ${values.subject}`,
      "",
      values.message,
    ]
      .filter((line) => line !== null)
      .join("\n");
    const opened = window.open(
      `https://wa.me/${values.division === "construction" ? CONS_WHATSAPP_NUMBER : AUTO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setPopupBlocked(!opened);
    track("contact_form_whatsapp", { division: values.division, locale, opened: Boolean(opened) });
    setSubmittedData(values);
  };

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#A5AA98] bg-[#E8E4DA] p-8 sm:p-12 space-y-6 text-[#45483F]"
      >
        <div className="flex items-center gap-3 text-[#4F5747]">
          <SuccessCircleIcon className="h-6 w-6 text-[#45483F]" />
          <span className="text-xs uppercase tracking-[0.18em]">
            {t.contactPage.successBadge}
          </span>
        </div>

        <h3 className="font-display-editorial text-3xl sm:text-4xl text-[#45483F]">
          {t.contactPage.successThankYou}, {submittedData.fullName}.
        </h3>

        {popupBlocked && (
          <p className="text-sm font-medium text-red-800 leading-relaxed">
            {locale === "ar"
              ? "لم يفتح واتساب تلقائياً. اضغط زر واتساب في هذه الصفحة أو اتصل بنا مباشرة حتى لا تضيع رسالتك."
              : locale === "en"
                ? "WhatsApp did not open automatically. Use the WhatsApp button on this page or call us directly so your message is not lost."
                : "WhatsApp otomatik açılmadı. Mesajınız kaybolmasın diye bu sayfadaki WhatsApp düğmesini kullanın veya bizi doğrudan arayın."}
          </p>
        )}
        <p className="text-sm text-[#4F5747] leading-relaxed">
          <strong className="text-[#45483F] font-medium">
            {submittedData.division === "automotive"
              ? "AutoClub Merter"
              : "Genç Group İnşaat"}
          </strong>{" "}
         , {HANDOFF_NOTE[submittedData.division][locale]}
        </p>

        <button
          type="button"
          onClick={() => setSubmittedData(null)}
          className="btn-stone-outline"
        >
          {t.contactPage.sendAnotherBtn}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#D8D3C7] bg-[#E8E4DA] p-8 sm:p-12 space-y-6 text-[#45483F]"
    >
      <div className="border-b border-[#D8D3C7] pb-5">
        <p className="text-xs uppercase tracking-[0.18em] text-[#4F5747] mb-1">
          {t.contactPage.formOverline}
        </p>
        <h2 className="font-display-editorial text-3xl sm:text-4xl text-[#45483F]">
          {t.contactPage.formTitle}
        </h2>
      </div>

      {/* Division Selector Radio Cards */}
      <fieldset className="space-y-2">
        <legend className="text-xs uppercase tracking-[0.16em] text-[#4F5747] mb-2">
          {t.contactPage.divisionLegend}
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label
            className={`cursor-pointer border p-5 transition-colors ${
              selectedDivision === "automotive"
                ? "border-[#45483F] bg-[#F3F0E8]"
                : "border-[#D8D3C7] bg-[#F3F0E8]/50 hover:border-[#A5AA98]"
            }`}
          >
            <input
              type="radio"
              value="automotive"
              name="division"
              checked={selectedDivision === "automotive"}
              onChange={() => setSelectedDivision("automotive")}
              className="sr-only"
            />
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#4F5747] block">
              {t.contactPage.autoCardOverline}
            </span>
            <span className="font-display-editorial text-2xl text-[#45483F] block mt-1">
              AutoClub Merter
            </span>
            <span className="text-xs text-[#4F5747] block mt-0.5">
              {t.contactPage.autoCardSub}
            </span>
          </label>

          <label
            className={`cursor-pointer border p-5 transition-colors ${
              selectedDivision === "construction"
                ? "border-[#45483F] bg-[#F3F0E8]"
                : "border-[#D8D3C7] bg-[#F3F0E8]/50 hover:border-[#A5AA98]"
            }`}
          >
            <input
              type="radio"
              value="construction"
              name="division"
              checked={selectedDivision === "construction"}
              onChange={() => setSelectedDivision("construction")}
              className="sr-only"
            />
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#4F5747] block">
              {t.contactPage.consCardOverline}
            </span>
            <span className="font-display-editorial text-2xl text-[#45483F] block mt-1">
              Genç Group İnşaat
            </span>
            <span className="text-xs text-[#4F5747] block mt-0.5">
              {t.contactPage.consCardSub}
            </span>
          </label>
        </div>
      </fieldset>

      {/* Full Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs uppercase tracking-[0.16em] text-[#4F5747] mb-2"
          >
            {t.contactPage.fullNameLabel}
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder={t.contactPage.fullNamePlaceholder}
            name="fullName"
            aria-invalid={!!errors.fullName}
            className={`w-full border bg-[#F3F0E8] px-4 py-3 text-sm text-[#45483F] placeholder:text-[#4F5747] focus:border-[#45483F] focus:outline-none ${
              errors.fullName ? "border-red-600" : "border-[#D8D3C7]"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs uppercase tracking-[0.16em] text-[#4F5747] mb-2"
          >
            {t.contactPage.phoneLabel}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={t.contactPage.phonePlaceholder}
            name="phone"
            aria-invalid={!!errors.phone}
            className={`w-full border bg-[#F3F0E8] px-4 py-3 text-sm text-[#45483F] placeholder:text-[#4F5747] focus:border-[#45483F] focus:outline-none ${
              errors.phone ? "border-red-600" : "border-[#D8D3C7]"
            }`}
          />
        </div>
      </div>

      {/* Email & Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-[0.16em] text-[#4F5747] mb-2"
          >
            {t.contactPage.emailLabel}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            placeholder={t.contactPage.emailPlaceholder}
            name="email"
            aria-invalid={!!errors.email}
            className={`w-full border bg-[#F3F0E8] px-4 py-3 text-sm text-[#45483F] placeholder:text-[#4F5747] focus:border-[#45483F] focus:outline-none ${
              errors.email ? "border-red-600" : "border-[#D8D3C7]"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-xs uppercase tracking-[0.16em] text-[#4F5747] mb-2"
          >
            {t.contactPage.subjectLabel}
          </label>
          <input
            id="subject"
            type="text"
            placeholder={
              selectedDivision === "automotive"
                ? t.contactPage.subjectAutoPlaceholder
                : t.contactPage.subjectConsPlaceholder
            }
            name="subject"
            aria-invalid={!!errors.subject}
            defaultValue={defaultSubject}
            className={`w-full border bg-[#F3F0E8] px-4 py-3 text-sm text-[#45483F] placeholder:text-[#4F5747] focus:border-[#45483F] focus:outline-none ${
              errors.subject ? "border-red-600" : "border-[#D8D3C7]"
            }`}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs uppercase tracking-[0.16em] text-[#4F5747] mb-2"
        >
          {t.contactPage.messageLabel}
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder={t.contactPage.messagePlaceholder}
          name="message"
            aria-invalid={!!errors.message}
          className={`w-full border bg-[#F3F0E8] p-4 text-sm text-[#45483F] placeholder:text-[#4F5747] focus:border-[#45483F] focus:outline-none ${
            errors.message ? "border-red-600" : "border-[#D8D3C7]"
          }`}
        />
      </div>

      <button
        type="submit"
        className="btn-olive-primary w-full sm:w-auto justify-center disabled:opacity-60"
      >
        <span>{t.contactPage.submitBtn}</span>
        <SendIcon className="h-4 w-4" />
      </button>
    </form>
  );
}
