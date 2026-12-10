import type { Locale } from "@/content/siteData";

/** Per-locale titles and descriptions, authored per language. */
export const PAGE_META: Record<
  string,
  Record<Locale, { title: string; description: string }>
> = {
  home: {
    tr: {
      title: "Genç Group | Merter Oto Kaporta, Boya & PPF · Genç Group İnşaat",
      description:
        "Genç Group; Merter / Güngören'deki AutoClub Merter atölyesinde kaporta, oto boya, boyasız göçük düzeltme ve PPF hizmetleri, Genç Group İnşaat ile yapı çözümleri sunar.",
    },
    en: {
      title: "Genç Group | Merter Body Repair, Paint & PPF · Genç Group Construction",
      description:
        "Genç Group runs AutoClub Merter in Merter, Güngören for body repair, car paint, paintless dent repair and PPF, and Genç Group Construction for building projects.",
    },
    ar: {
      title: "Genç Group | إصلاح هياكل وطلاء وحماية PPF في مرتر · Genç Group للإنشاءات",
      description:
        "تدير Genç Group مركز AutoClub Merter في مرتر بغونغورين لإصلاح الهياكل وطلاء السيارات وإصلاح الصدمات بدون طلاء وحماية PPF، وGenç Group للإنشاءات لمشاريع البناء.",
    },
  },
  about: {
    tr: {
      title:
        "Hakkımızda | Kurucumuz Davut Genç ve Genç Group Mirası, AutoClub Merter & Genç İnşaat",
      description:
        "1976 Zeytinburnu doğumlu kurucumuz Davut Genç'in 1991'de başlayan esnaflık serüveni, bugün modern inşaat projeleri (Genç Group İnşaat) ve premium araç yüzey uzmanlığı (AutoClub Merter) ile 30+ yıllık güven mirasını sürdürüyor.",
    },
    en: {
      title: "About Us | Founder Davut Genç and the Genç Group Story",
      description:
        "Born in Zeytinburnu in 1976, our founder Davut Genç started trading in 1991. Today that 30-year record of trust continues through Genç Group Construction and AutoClub Merter.",
    },
    ar: {
      title: "من نحن | مؤسسنا داوود غينتش وقصة Genç Group",
      description:
        "بدأ مؤسسنا داوود غينتش، المولود في زيتين بورنو عام 1976، رحلته التجارية عام 1991، ويواصل اليوم إرثاً من الثقة يمتد لأكثر من 30 عاماً عبر Genç Group للإنشاءات وAutoClub Merter.",
    },
  },
  automotive: {
    tr: {
      title: "Merter Kaporta, Oto Boya & PPF | AutoClub Merter, Genç Group",
      description:
        "Merter / Güngören'deki AutoClub Merter atölyesi: kaporta ve tampon onarımı, oto boya, boyasız göçük düzeltme, PPF ve seramik kaplama. Randevu: 0543 819 30 24.",
    },
    en: {
      title: "Merter Body Repair, Car Paint & PPF | AutoClub Merter",
      description:
        "Body repair, colour-matched car paint, paintless dent repair and PPF surface protection in Merter, Güngören, at the AutoClub Merter workshop.",
    },
    ar: {
      title: "إصلاح هياكل وطلاء وحماية PPF في مرتر | AutoClub Merter",
      description:
        "إصلاح هياكل السيارات والطلاء بمطابقة لونية وإصلاح الصدمات بدون طلاء وحماية الأسطح PPF في مرتر بغونغورين، في مركز AutoClub Merter.",
    },
  },
  automotiveServices: {
    tr: {
      title: "Oto Kaporta, Boya, Göçük Düzeltme ve PPF Hizmetleri | AutoClub Merter",
      description:
        "AutoClub Merter hizmetleri: kaporta ve tampon onarımı, oto boya ve renk eşleştirme, boyasız göçük düzeltme (PDR), PPF ve seramik kaplama. Merter / Güngören, İstanbul.",
    },
    en: {
      title: "Body Repair, Paint, Dent Repair and PPF Services | AutoClub Merter",
      description:
        "AutoClub Merter services: body and bumper repair, car paint, paintless dent repair, PPF and ceramic coating in Merter, Güngören.",
    },
    ar: {
      title: "خدمات إصلاح الهياكل والطلاء والصدمات وحماية PPF | AutoClub Merter",
      description:
        "خدمات AutoClub Merter: إصلاح الهياكل والمصدات وطلاء السيارات وإصلاح الصدمات بدون طلاء وحماية PPF والسيراميك في مرتر بغونغورين.",
    },
  },
  construction: {
    tr: {
      title: "Genç Group İnşaat | İnşaat ve Yapı Çözümleri, Genç Group",
      description:
        "Genç Group İnşaat; modern yapı anlayışı, kaliteli işçilik ve mühendislik disipliniyle profesyonel yapı çözümleri sunar.",
    },
    en: {
      title: "Genç Group Construction | Building and Construction Solutions",
      description:
        "Genç Group Construction builds residential and commercial projects with contemporary architecture, strong structural engineering and quality materials in Istanbul.",
    },
    ar: {
      title: "Genç Group للإنشاءات | حلول البناء والمشاريع الإنشائية",
      description:
        "تبني Genç Group للإنشاءات مشاريع سكنية وتجارية بعمارة معاصرة وهندسة إنشائية قوية ومواد عالية الجودة في إسطنبول.",
    },
  },
  constructionProjects: {
    tr: {
      title: "Mimari Yaklaşım ve Proje Portfolyosu | Genç Group İnşaat",
      description:
        "Genç Group İnşaat mimari proje portfolyosu ve yapı yaklaşımları.",
    },
    en: {
      title: "Architectural Approach and Project Portfolio | Genç Group Construction",
      description:
        "The Genç Group Construction project portfolio and architectural approach, including the Telsiz project and selected building work.",
    },
    ar: {
      title: "النهج المعماري ومحفظة المشاريع | Genç Group للإنشاءات",
      description:
        "محفظة مشاريع Genç Group للإنشاءات ونهجها المعماري، بما فيها مشروع تلسيز وأعمال بناء مختارة.",
    },
  },
  contact: {
    tr: {
      title: "İletişim ve Randevu | AutoClub Merter & Genç Group İnşaat",
      description:
        "Genç Group Otomotiv (AutoClub Merter, 0543 819 30 24, Merter / Güngören) ve Genç Group İnşaat bölümleri için doğrudan iletişim kanalları.",
    },
    en: {
      title: "Contact and Appointments | AutoClub Merter & Genç Group Construction",
      description:
        "Direct contact channels for AutoClub Merter (0543 819 30 24, Merter, Güngören) and Genç Group Construction.",
    },
    ar: {
      title: "التواصل وحجز المواعيد | AutoClub Merter وGenç Group للإنشاءات",
      description:
        "قنوات تواصل مباشرة مع AutoClub Merter على الرقم 0543 819 30 24 في مرتر بغونغورين، ومع Genç Group للإنشاءات.",
    },
  },
  caseStudy: {
    tr: {
      title: "Hamed Mohamed | 3D & AI Dijital Mimari Vaka Çalışması, Creative Dev",
      description:
        "Yazılım mühendisi Hamed Mohamed tarafından geliştirilen etkileşimli 3D ve AI destekli mekânsal mimari konsept stüdyosu ve web teknolojileri vaka çalışması.",
    },
    en: {
      title: "Hamed Mohamed | 3D & AI Digital Architecture Case Study",
      description:
        "An interactive 3D and AI spatial architecture concept studio and web technology case study by software engineer Hamed Mohamed.",
    },
    ar: {
      title: "حامد محمد | دراسة حالة العمارة الرقمية ثلاثية الأبعاد والذكاء الاصطناعي",
      description:
        "استوديو مفاهيم معمارية مكانية تفاعلي بتقنيات ثلاثية الأبعاد وذكاء اصطناعي، ودراسة حالة لتقنيات الويب من تطوير المهندس حامد محمد.",
    },
  },
};
