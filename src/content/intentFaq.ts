import type { Locale } from "@/content/siteData";

/**
 * Questions visitors actually ask before calling, answered with facts
 * already published on the site. Rendered visibly and mirrored in
 * FAQPage structured data by IntentFaq.
 */
export interface IntentFaqBlock {
  overline: string;
  headline: string;
  items: { q: string; a: string }[];
}

export const AUTOMOTIVE_FAQ: Record<Locale, IntentFaqBlock> = {
  tr: {
    overline: "Sık Sorulan Sorular",
    headline: "Kaporta, boya ve koruma hakkında merak edilenler",
    items: [
      {
        q: "Merter'de kaporta onarımı için nasıl randevu alabilirim, hasarı önceden gösterebilir miyim?",
        a: "AutoClub Merter atölyemiz Güngören Merter'de. Hasarın fotoğraflarını 0543 819 30 24 numarasına WhatsApp ile gönderebilir, ön görüşme sonrası atölye ziyareti için randevu alabilirsiniz. Kesin kapsam, araç yerinde incelendikten sonra paylaşılır.",
      },
      {
        q: "Boyasız göçük düzeltme hangi hasarlarda işe yarar, dolu hasarı da düzeltilir mi?",
        a: "Boyası çatlamamış park göçükleri, kapı çarpmaları ve dolu hasarı gibi yüzey deformasyonları, orijinal fabrika boyasına dokunmadan özel ekipmanla giderilir. Boya çatlağı, keskin kırık veya panel kenarına yakın hasarlarda uygunluk yerinde kontrol edilir.",
      },
      {
        q: "PPF kaplama ile seramik kaplama arasındaki fark nedir, hangisini seçmeliyim?",
        a: "PPF, taş vuruklarına ve çiziklere karşı fiziksel bir koruma filmidir; şeffaf veya saten mat, bölgesel ya da tam gövde uygulanabilir. Seramik kaplama ise yüzeye parlaklık ve su iticilik kazandırır. İkisi birlikte de uygulanabilir, seçim aracın kullanımına göre görüşülür.",
      },
      {
        q: "Tampon onarımı ve oto boyada renk tutturulur mu?",
        a: "Kaporta ve tampon onarımının ardından boyanacak bölge hazırlanır, aracın mevcut tonuna uygun renk eşleştirilerek uygulanır. Yüzey, teslim öncesi ışık altında kontrol edilir, gerekiyorsa polisaj yapılır.",
      },
    ],
  },
  en: {
    overline: "Frequently Asked Questions",
    headline: "Body repair, paint and protection, answered",
    items: [
      {
        q: "How do I book body repair in Merter, and can I show the damage first?",
        a: "The AutoClub Merter workshop is in Merter, Güngören. Send photos of the damage on WhatsApp to 0543 819 30 24 for a first assessment, then book a workshop visit. The exact scope is confirmed once the car is inspected in person.",
      },
      {
        q: "When does paintless dent repair work, and can hail damage be fixed this way?",
        a: "Parking dents, door dings and hail damage can be removed with specialist tools without touching the original factory paint, as long as the paint is not cracked. Damage with cracked paint, a sharp crease or a hit near a panel edge is checked for suitability in the workshop.",
      },
      {
        q: "What is the difference between PPF and ceramic coating, and which should I choose?",
        a: "PPF is a physical protection film against stone chips and scratches, available clear or satin matte, on single panels or the full body. Ceramic coating adds gloss and water repellency to the surface. The two can also be combined, and the choice is discussed around how the car is used.",
      },
      {
        q: "Can bumper repair and car paint be colour matched to the rest of the car?",
        a: "After body and bumper repair, the area is prepared and painted in a colour matched to the car's existing tone. The surface is checked under light before delivery, with polishing where needed.",
      },
    ],
  },
  ar: {
    overline: "أسئلة شائعة",
    headline: "إصلاح الهياكل والطلاء والحماية، بإجابات واضحة",
    items: [
      {
        q: "كيف أحجز إصلاح هيكل السيارة في مرتر، وهل يمكنني عرض الضرر أولاً؟",
        a: "مركز AutoClub Merter في مرتر بغونغورين. أرسل صور الضرر عبر واتساب إلى الرقم 0543 819 30 24 لتقييم أولي، ثم احجز زيارة للمركز. يُؤكَّد نطاق العمل النهائي بعد فحص السيارة على الطبيعة.",
      },
      {
        q: "متى ينجح إصلاح الصدمات بدون طلاء، وهل يعالج أضرار البَرَد؟",
        a: "صدمات المواقف وخبطات الأبواب وأضرار البَرَد تُزال بمعدات خاصة دون المساس بطلاء المصنع الأصلي، ما دام الطلاء غير متشقق. أما الضرر مع تشقق الطلاء أو كسر حاد أو قرب حافة اللوح فيُفحص في المركز لتحديد إمكانية الإصلاح.",
      },
      {
        q: "ما الفرق بين فيلم حماية الطلاء PPF والنانو سيراميك، وأيهما أختار؟",
        a: "فيلم PPF حماية مادية ضد ضربات الحصى والخدوش، ويتوفر شفافاً أو مطفياً ساتان، لأجزاء محددة أو للهيكل كاملاً. أما السيراميك فيمنح السطح لمعاناً وطرداً للماء. يمكن الجمع بينهما أيضاً، ويُتفق على الاختيار حسب استخدام السيارة.",
      },
      {
        q: "هل يمكن مطابقة لون إصلاح المصدات وطلاء السيارة مع باقي الهيكل؟",
        a: "بعد إصلاح الهيكل والمصدات تُجهَّز المنطقة وتُطلى بلون مطابق لدرجة لون السيارة الحالية. يُفحص السطح تحت الإضاءة قبل التسليم، مع التلميع عند الحاجة.",
      },
    ],
  },
};

export const CONSTRUCTION_FAQ: Record<Locale, IntentFaqBlock> = {
  tr: {
    overline: "Sık Sorulan Sorular",
    headline: "İnşaat ve dönüşüm sürecinde merak edilenler",
    items: [
      {
        q: "İstanbul'da inşaat firması arıyorum, Genç Group İnşaat nerede ve hangi işleri yapar?",
        a: "Genç Group İnşaat, Zeytinburnu Telsiz Mahallesi merkezli çalışır. Betonarme ve çelik taşıyıcı sistemler, kaba yapıdan anahtar teslim üstyapıya, mimari cephe ve renovasyon işleri mühendislik disipliniyle yürütülür. İletişim: 0532 600 95 61.",
      },
      {
        q: "Kentsel dönüşümde binamızı yeniletmek istersek süreç nasıl ilerler?",
        a: "Süreç, mevcut yapının durumu ve hak sahiplerinin beklentileri dinlenerek başlar. Zemin ve taşıyıcı sistem değerlendirmesinin ardından mimari çözüm, kapsam ve teslim planı yazılı olarak paylaşılır. Devlet destekleri, başvuru döneminde geçerli koşullara göre ayrıca değerlendirilir.",
      },
      {
        q: "Anahtar teslim inşaat neleri kapsar?",
        a: "Zemin etüdünden betonarme veya çelik taşıyıcı sisteme, doğal taş ve cam cepheden ince yapı ve iç mekân teslimine kadar tüm aşamalar tek elden yönetilir. Kapsam, proje özelinde sözleşmede netleştirilir.",
      },
      {
        q: "Mevcut binada renovasyon ve iç mimari uygulaması yapıyor musunuz?",
        a: "Evet. Mevcut yapıların statik ve estetik açıdan dönüştürülmesi, doğal malzeme seçimi ve ince yapı işçiliğiyle anahtar teslim iç mimari uygulamalar yapılır.",
      },
    ],
  },
  en: {
    overline: "Frequently Asked Questions",
    headline: "Building and transformation, answered",
    items: [
      {
        q: "I am looking for a construction company in Istanbul. Where is Genç Group Construction and what does it build?",
        a: "Genç Group Construction is based in Telsiz, Zeytinburnu. It delivers reinforced concrete and steel structural systems, turnkey superstructure work, architectural facades and renovation under engineering discipline. Contact: 0532 600 95 61.",
      },
      {
        q: "How does the process work if we want our building renewed through urban transformation?",
        a: "It starts by listening to the current building's condition and the owners' expectations. After ground and structural assessment, the architectural solution, scope and delivery plan are shared in writing. State support is assessed separately under the conditions valid at application time.",
      },
      {
        q: "What does turnkey construction cover?",
        a: "Every stage under one roof, from geotechnical ground survey and reinforced concrete or steel structure to natural stone and glass facades, fine interior work and handover. The scope is fixed per project in the contract.",
      },
      {
        q: "Do you renovate existing buildings and handle interior fit-out?",
        a: "Yes. Existing buildings are transformed structurally and aesthetically, with curated natural materials and fine interior craftsmanship delivered turnkey.",
      },
    ],
  },
  ar: {
    overline: "أسئلة شائعة",
    headline: "البناء والتحول الحضري، بإجابات واضحة",
    items: [
      {
        q: "أبحث عن شركة إنشاءات في إسطنبول، أين تقع Genç Group للإنشاءات وماذا تبني؟",
        a: "تعمل Genç Group للإنشاءات من تلسيز في زيتين بورنو. تنفذ الهياكل الخرسانية المسلحة والفولاذية، والبنية الفوقية بتسليم مفتاح، والواجهات المعمارية والتجديد بانضباط هندسي. للتواصل: 0532 600 95 61.",
      },
      {
        q: "كيف تسير العملية إذا أردنا تجديد مبنانا ضمن التحول الحضري؟",
        a: "تبدأ العملية بدراسة حالة المبنى الحالي وتوقعات الملاك. وبعد تقييم التربة والهيكل الإنشائي يُشارك الحل المعماري ونطاق العمل وخطة التسليم كتابة. أما الدعم الحكومي فيُقيَّم على حدة وفق الشروط السارية وقت التقديم.",
      },
      {
        q: "ماذا يشمل البناء بتسليم المفتاح؟",
        a: "كل المراحل تحت سقف واحد، من دراسة التربة والهيكل الخرساني المسلح أو الفولاذي إلى واجهات الحجر الطبيعي والزجاج والتشطيبات الداخلية الدقيقة والتسليم. يُثبَّت نطاق العمل لكل مشروع في العقد.",
      },
      {
        q: "هل تجددون المباني القائمة وتنفذون التشطيبات الداخلية؟",
        a: "نعم. تُطوَّر المباني القائمة إنشائياً وجمالياً بخامات طبيعية مختارة وحرفية تشطيبات داخلية دقيقة، وتُسلَّم جاهزة.",
      },
    ],
  },
};
