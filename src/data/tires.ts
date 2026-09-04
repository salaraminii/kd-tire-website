export type TireLocale = "fa" | "en" | "ar";
export type LocalizedText = {
  fa: string;
  en: string;
  ar: string;
};
export type TireCertification = {
  code: string;
  label?: LocalizedText;
};
export type Tire = {
  slug: string;
  brand: string;
  model: string;
  pattern: string;
  size: string;
  pr: string;
  axleCode: string;
  axle: LocalizedText;
  applicationCode: string;
  application: LocalizedText;
  serviceType: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  image: string;
  alt: LocalizedText;
  technical: {
    loadIndex: string | null;
    speedRating: string | null;
    loadIndexSpeedRating: string | null;
    treadDepthMm: number | null;
    sectionWidthMm: number | null;
    overallDiameterMm: number | null;
    rim: string | null;
    maxLoadKgSingle: number | null;
    maxLoadKgDual: number | null;
    maxPressureKpa: number | null;
    tubeType: "TL" | "TT" | null;
    construction: "RADIAL" | "BIAS" | null;
  };
  origin: {
    country: LocalizedText | null;
    manufacturer: string | null;
  };
  certifications: TireCertification[];
  commercial: {
    inquiryAvailable: boolean;
    wholesaleAvailable: boolean;
    containerOrderAvailable: boolean;
    mixedOrderAvailable: boolean;
  };
  source?: {
    document: string;
    catalogPage: number;
  };
};
const china: LocalizedText = {fa: "چین", en: "China", ar: "الصين"};
const COPARTNER_MANUFACTURER = "Sichuan Kalevei Technology Co., Ltd.";
const COPARTNER_PLACEHOLDER = "/images/tires/copartner/copartner-placeholder.jpg";
function copartnerImage(model: string) {
  const safe = model.toLowerCase().replaceAll("++", "-plus-plus").replaceAll("+", "-plus");
  return `/images/tires/copartner-dark/${safe}.jpg`;
}
function makeCopartnerTire(input: {
  slug: string; model: string; size: string; pr: string; axleCode: string; applicationCode: string;
  loadIndex: string; speedRating: string; rim: string; sectionWidthMm: number; overallDiameterMm: number; treadDepthMm: number; catalogPage: number;
}): Tire {
  const applications: Record<string, LocalizedText> = {
    LONG_HAUL_HIGH_SPEED: {fa: "مسافت طولانی / سرعت بالا", en: "Long Haul / High Speed", ar: "مسافات طويلة / سرعة عالية"},
    REASONABLE_LONG_HAUL: {fa: "مسافت طولانی", en: "Long Haul", ar: "مسافات طويلة"},
    REASONABLE_SHORT_HAUL: {fa: "مسافت کوتاه / منطقه‌ای", en: "Short Haul / Regional", ar: "مسافات قصيرة / إقليمي"},
    MINING_BUILDING: {fa: "معدنی / عمرانی", en: "Mining / Building", ar: "تعدين / إنشاءات"},
    WINTER: {fa: "زمستانی", en: "Winter", ar: "شتوي"},
  };
  const axles: Record<string, LocalizedText> = {
    DRIVE: {fa: "محور محرک", en: "Drive Axle", ar: "محور الدفع"},
    TRAILER: {fa: "تریلر", en: "Trailer", ar: "مقطورة"},
    MULTI_POSITION: {fa: "چندمحوره / چندموقعیتی", en: "Multi-position", ar: "متعدد المواضع"},
  };
  const application = applications[input.applicationCode];
  const axle = axles[input.axleCode];
  return {
    slug: input.slug, brand: "COPARTNER", model: input.model, pattern: input.model, size: input.size, pr: input.pr, axleCode: input.axleCode, axle, applicationCode: input.applicationCode, application,
    serviceType: application,
    description: {
      fa: `لاستیک کامیونی COPARTNER ${input.model} سایز ${input.size} برای کاربرد ${application.fa}، مطابق مشخصات درج‌شده در کاتالوگ 2025 Copartner.`,
      en: `COPARTNER ${input.model} truck tire in ${input.size} for ${application.en} applications, based on the 2025 Copartner TBR catalogue.`,
      ar: `إطار شاحنة COPARTNER ${input.model} مقاس ${input.size} لاستخدامات ${application.ar} وفق كتالوج Copartner TBR لعام 2025.`,
    },
    features: [
      {fa: `سایز ${input.size}`, en: `Size ${input.size}`, ar: `المقاس ${input.size}`},
      {fa: `${input.pr} با شاخص بار ${input.loadIndex}`, en: `${input.pr} with load index ${input.loadIndex}`, ar: `${input.pr} ومؤشر حمولة ${input.loadIndex}`},
      {fa: `کد سرعت ${input.speedRating}`, en: `Speed symbol ${input.speedRating}`, ar: `رمز السرعة ${input.speedRating}`},
    ],
    image: copartnerImage(input.model) || COPARTNER_PLACEHOLDER,
    alt: {
      fa: `لاستیک کامیون COPARTNER ${input.model} سایز ${input.size}`,
      en: `COPARTNER ${input.model} truck tire ${input.size}`,
      ar: `إطار شاحنة COPARTNER ${input.model} مقاس ${input.size}`,
    },
    technical: {
      loadIndex: input.loadIndex, speedRating: input.speedRating, loadIndexSpeedRating: `${input.loadIndex} ${input.speedRating}`, treadDepthMm: input.treadDepthMm, sectionWidthMm: input.sectionWidthMm, overallDiameterMm: input.overallDiameterMm, rim: input.rim, maxLoadKgSingle: null, maxLoadKgDual: null, maxPressureKpa: null, tubeType: null, construction: "RADIAL",
    },
    origin: {country: china, manufacturer: COPARTNER_MANUFACTURER}, certifications: [],
    commercial: {inquiryAvailable: true, wholesaleAvailable: true, containerOrderAvailable: true, mixedOrderAvailable: true},
    source: {document: "COPARTNER TBR TIRE-2025", catalogPage: input.catalogPage},
  };
}
const existingTires: Tire[] = [
  {
    slug: "giti-gdr675", brand: "GITI", model: "GDR675", pattern: "GDR675", size: "315/80R22.5", pr: "18PR", axleCode: "DRIVE",
    axle: {fa: "محور محرک", en: "Drive Axle", ar: "محور الدفع"}, applicationCode: "COMMERCIAL",
    application: {fa: "مسیر منطقه‌ای / حمل‌ونقل تجاری", en: "Regional / Commercial Transport", ar: "نقل إقليمي / تجاري"}, serviceType: {fa: "کامیون تجاری", en: "Commercial Truck", ar: "شاحنات تجارية"},
    description: {fa: "اطلاعات این محصول هنوز باید با کاتالوگ رسمی سازنده نهایی شود.", en: "This product data should still be finalized against the official manufacturer catalogue.", ar: "يجب استكمال بيانات هذا المنتج وفق الكتالوج الرسمي للشركة المصنعة."},
    features: [], image: "/images/tires/giti-gdr675.png",
    alt: {fa: "لاستیک کامیون GITI GDR675 سایز 315/80R22.5", en: "GITI GDR675 truck tire 315/80R22.5", ar: "إطار شاحنة GITI GDR675 مقاس 315/80R22.5"},
    technical: {loadIndex: null, speedRating: null, loadIndexSpeedRating: null, treadDepthMm: null, sectionWidthMm: null, overallDiameterMm: null, rim: null, maxLoadKgSingle: null, maxLoadKgDual: null, maxPressureKpa: null, tubeType: null, construction: "RADIAL"},
    origin: {country: null, manufacturer: null}, certifications: [], commercial: {inquiryAvailable: true, wholesaleAvailable: true, containerOrderAvailable: true, mixedOrderAvailable: true},
  },
  {
    slug: "triangle-trd06", brand: "TRIANGLE", model: "TRD06", pattern: "TRD06", size: "315/80R22.5", pr: "18PR", axleCode: "DRIVE",
    axle: {fa: "محور محرک", en: "Drive Axle", ar: "محور الدفع"}, applicationCode: "COMMERCIAL",
    application: {fa: "حمل‌ونقل منطقه‌ای", en: "Regional Transport", ar: "نقل إقليمي"}, serviceType: {fa: "کامیون تجاری", en: "Commercial Truck", ar: "شاحنات تجارية"},
    description: {fa: "اطلاعات این محصول هنوز باید با کاتالوگ رسمی سازنده نهایی شود.", en: "This product data should still be finalized against the official manufacturer catalogue.", ar: "يجب استكمال بيانات هذا المنتج وفق الكتالوج الرسمي للشركة المصنعة."},
    features: [], image: "/images/tires/triangle-trd06.png",
    alt: {fa: "لاستیک کامیون TRIANGLE TRD06 سایز 315/80R22.5", en: "TRIANGLE TRD06 truck tire 315/80R22.5", ar: "إطار شاحنة TRIANGLE TRD06 مقاس 315/80R22.5"},
    technical: {loadIndex: null, speedRating: null, loadIndexSpeedRating: null, treadDepthMm: null, sectionWidthMm: null, overallDiameterMm: null, rim: null, maxLoadKgSingle: null, maxLoadKgDual: null, maxPressureKpa: null, tubeType: null, construction: "RADIAL"},
    origin: {country: null, manufacturer: null}, certifications: [], commercial: {inquiryAvailable: true, wholesaleAvailable: true, containerOrderAvailable: true, mixedOrderAvailable: true},
  },
  {
    slug: "jinyu-jd575", brand: "JINYU", model: "JD575", pattern: "JD575", size: "315/80R22.5", pr: "18PR", axleCode: "DRIVE",
    axle: {fa: "محور محرک", en: "Drive Axle", ar: "محور الدفع"}, applicationCode: "COMMERCIAL",
    application: {fa: "کامیون تجاری", en: "Commercial Truck", ar: "شاحنات تجارية"}, serviceType: {fa: "کامیون تجاری", en: "Commercial Truck", ar: "شاحنات تجارية"},
    description: {fa: "اطلاعات این محصول هنوز باید با کاتالوگ رسمی سازنده نهایی شود.", en: "This product data should still be finalized against the official manufacturer catalogue.", ar: "يجب استكمال بيانات هذا المنتج وفق الكتالوج الرسمي للشركة المصنعة."},
    features: [], image: "/images/tires/jinyu-jd575.png",
    alt: {fa: "لاستیک کامیون JINYU JD575 سایز 315/80R22.5", en: "JINYU JD575 truck tire 315/80R22.5", ar: "إطار شاحنة JINYU JD575 مقاس 315/80R22.5"},
    technical: {loadIndex: null, speedRating: null, loadIndexSpeedRating: null, treadDepthMm: null, sectionWidthMm: null, overallDiameterMm: null, rim: null, maxLoadKgSingle: null, maxLoadKgDual: null, maxPressureKpa: null, tubeType: null, construction: "RADIAL"},
    origin: {country: null, manufacturer: null}, certifications: [], commercial: {inquiryAvailable: true, wholesaleAvailable: true, containerOrderAvailable: true, mixedOrderAvailable: true},
  },
];
const copartnerTires: Tire[] = [
  makeCopartnerTire({slug: "copartner-cp356dg-12r22-5-18pr", model: "CP356DG", size: "12R22.5", pr: "18PR", axleCode: "DRIVE", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 21.0, catalogPage: 11}),
  makeCopartnerTire({slug: "copartner-cp585-385-65r22-5-20pr-20pr", model: "CP585", size: "385/65R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "160", speedRating: "K", rim: "11.75", sectionWidthMm: 389, overallDiameterMm: 1070, treadDepthMm: 15.5, catalogPage: 12}),
  makeCopartnerTire({slug: "copartner-cp585-385-65r22-5-24pr-24pr", model: "CP585", size: "385/65R22.5", pr: "24PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "164", speedRating: "K", rim: "11.75", sectionWidthMm: 389, overallDiameterMm: 1070, treadDepthMm: 15.5, catalogPage: 12}),
  makeCopartnerTire({slug: "copartner-cp586-385-65r22-5-20pr", model: "CP586", size: "385/65R22.5", pr: "20PR", axleCode: "TRAILER", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "160", speedRating: "K", rim: "11.75", sectionWidthMm: 389, overallDiameterMm: 1072, treadDepthMm: 15.5, catalogPage: 13}),
  makeCopartnerTire({slug: "copartner-cp587-385-65r22-5-20pr", model: "CP587", size: "385/65R22.5", pr: "20PR", axleCode: "TRAILER", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "160", speedRating: "K", rim: "11.75", sectionWidthMm: 389, overallDiameterMm: 1072, treadDepthMm: 15.5, catalogPage: 14}),
  makeCopartnerTire({slug: "copartner-cp589-385-65r22-5-22pr", model: "CP589", size: "385/65R22.5", pr: "22PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "162", speedRating: "K", rim: "11.75", sectionWidthMm: 389, overallDiameterMm: 1072, treadDepthMm: 16.5, catalogPage: 15}),
  makeCopartnerTire({slug: "copartner-cp666g-12r22-5-18pr", model: "CP666G", size: "12R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 17.0, catalogPage: 17}),
  makeCopartnerTire({slug: "copartner-cp818-12r22-5-g-18pr-12r22-5g", model: "CP818", size: "12R22.5(G)", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 17.5, catalogPage: 18}),
  makeCopartnerTire({slug: "copartner-cp818-315-80r22-5-20pr-315", model: "CP818", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 17.5, catalogPage: 18}),
  makeCopartnerTire({slug: "copartner-cp929-12r22-5-18pr-12", model: "CP929", size: "12R22.5", pr: "18PR", axleCode: "TRAILER", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 15.5, catalogPage: 21}),
  makeCopartnerTire({slug: "copartner-cp929-315-80r22-5-20pr-315", model: "CP929", size: "315/80R22.5", pr: "20PR", axleCode: "TRAILER", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 15.5, catalogPage: 21}),
  makeCopartnerTire({slug: "copartner-cp962-315-80r22-5-20pr", model: "CP962", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 15.0, catalogPage: 22}),
  makeCopartnerTire({slug: "copartner-cp963-295-80r22-5-18pr-295-18", model: "CP963", size: "295/80R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 15.0, catalogPage: 23}),
  makeCopartnerTire({slug: "copartner-cp963-295-80r22-5-20pr-295-20", model: "CP963", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "154/151", speedRating: "L", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 15.0, catalogPage: 23}),
  makeCopartnerTire({slug: "copartner-cp963-315-80r22-5-18pr-315-18", model: "CP963", size: "315/80R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "151/148", speedRating: "M", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1014, treadDepthMm: 16.5, catalogPage: 23}),
  makeCopartnerTire({slug: "copartner-cp963-315-80r22-5-20pr-315-20", model: "CP963", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 15.0, catalogPage: 23}),
  makeCopartnerTire({slug: "copartner-cp969-315-80r22-5-20pr", model: "CP969", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 16.5, catalogPage: 25}),
  makeCopartnerTire({slug: "copartner-cp969-plus-plus-295-80r22-5-18pr-18", model: "CP969++", size: "295/80R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 15.0, catalogPage: 26}),
  makeCopartnerTire({slug: "copartner-cp969-plus-plus-295-80r22-5-20pr-20", model: "CP969++", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "LONG_HAUL_HIGH_SPEED", loadIndex: "154/151", speedRating: "L", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 15.0, catalogPage: 26}),
  makeCopartnerTire({slug: "copartner-cp157-315-80r22-5-20pr", model: "CP157", size: "315/80R22.5", pr: "20PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 19.0, catalogPage: 30}),
  makeCopartnerTire({slug: "copartner-cp157a-295-80r22-5-18pr-18", model: "CP157A", size: "295/80R22.5", pr: "18PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 19.0, catalogPage: 31}),
  makeCopartnerTire({slug: "copartner-cp157a-295-80r22-5-20pr-20", model: "CP157A", size: "295/80R22.5", pr: "20PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "154/151", speedRating: "L", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 19.0, catalogPage: 31}),
  makeCopartnerTire({slug: "copartner-cp158-295-80r22-5-18pr-295", model: "CP158", size: "295/80R22.5", pr: "18PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 19.0, catalogPage: 32}),
  makeCopartnerTire({slug: "copartner-cp158-315-80r22-5-20pr-315", model: "CP158", size: "315/80R22.5", pr: "20PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 19.0, catalogPage: 32}),
  makeCopartnerTire({slug: "copartner-cp162g-12r22-5-18pr", model: "CP162G", size: "12R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 17.5, catalogPage: 36}),
  makeCopartnerTire({slug: "copartner-cp167-12r22-5-a-g-18pr-12", model: "CP167", size: "12R22.5(A/G)", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 16.5, catalogPage: 37}),
  makeCopartnerTire({slug: "copartner-cp167-13r22-5-18pr-13", model: "CP167", size: "13R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "154/151", speedRating: "K", rim: "9.75", sectionWidthMm: 320, overallDiameterMm: 1124, treadDepthMm: 18.0, catalogPage: 37}),
  makeCopartnerTire({slug: "copartner-cp168-315-80r22-5-20pr-315-20", model: "CP168", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 16.0, catalogPage: 38}),
  makeCopartnerTire({slug: "copartner-cp168-315-80r22-5-22pr-315-22", model: "CP168", size: "315/80R22.5", pr: "22PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "167/164", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 16.0, catalogPage: 38}),
  makeCopartnerTire({slug: "copartner-cp168-12r22-5-a-18pr-12a", model: "CP168", size: "12R22.5(A)", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 14.5, catalogPage: 38}),
  makeCopartnerTire({slug: "copartner-cp168-315-80r22-5-a-20pr-315a", model: "CP168", size: "315/80R22.5(A)", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 14.5, catalogPage: 38}),
  makeCopartnerTire({slug: "copartner-cp359d-315-80r22-5-20pr-315", model: "CP359D", size: "315/80R22.5", pr: "20PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 20.5, catalogPage: 42}),
  makeCopartnerTire({slug: "copartner-cp359d-12r22-5-g-18pr-12", model: "CP359D", size: "12R22.5(G)", pr: "18PR", axleCode: "DRIVE", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 20.5, catalogPage: 42}),
  makeCopartnerTire({slug: "copartner-cp580-plus-plus-315-80r22-5-22pr", model: "CP580++", size: "315/80R22.5", pr: "22PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "164/160", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 17.0, catalogPage: 43}),
  makeCopartnerTire({slug: "copartner-cp989-295-80r22-5-20pr-295", model: "CP989", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "154/151", speedRating: "L", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 15.0, catalogPage: 45}),
  makeCopartnerTire({slug: "copartner-cp989-12r22-5-plus-18pr-12", model: "CP989", size: "12R22.5(PLUS)", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 17.5, catalogPage: 45}),
  makeCopartnerTire({slug: "copartner-cp999g-295-80r22-5-18pr", model: "CP999G", size: "295/80R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_LONG_HAUL", loadIndex: "152/149", speedRating: "M", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 16.0, catalogPage: 46}),
  makeCopartnerTire({slug: "copartner-cp261-315-80r22-5-22pr", model: "CP261", size: "315/80R22.5", pr: "22PR", axleCode: "DRIVE", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "167/164", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 19.5, catalogPage: 52}),
  makeCopartnerTire({slug: "copartner-cp262-12r22-5-a-18pr-18", model: "CP262", size: "12R22.5(A)", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "152/149", speedRating: "J", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 19.0, catalogPage: 53}),
  makeCopartnerTire({slug: "copartner-cp262-12r22-5-g-20pr-20", model: "CP262", size: "12R22.5(G)", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "152/149", speedRating: "J", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 20.5, catalogPage: 53}),
  makeCopartnerTire({slug: "copartner-cp269-12r22-5-g-18pr-12", model: "CP269", size: "12R22.5(G)", pr: "18PR", axleCode: "DRIVE", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "152/149", speedRating: "L", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 19.5, catalogPage: 57}),
  makeCopartnerTire({slug: "copartner-cp269-295-80r22-5-20pr-295", model: "CP269", size: "295/80R22.5", pr: "20PR", axleCode: "DRIVE", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "154/151", speedRating: "K", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 19.5, catalogPage: 57}),
  makeCopartnerTire({slug: "copartner-cp269-315-80r22-5-22pr-315-l", model: "CP269", size: "315/80R22.5", pr: "22PR", axleCode: "DRIVE", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "167/164", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 19.5, catalogPage: 57}),
  makeCopartnerTire({slug: "copartner-cp269-315-80r22-5-22pr-315-d", model: "CP269", size: "315/80R22.5", pr: "22PR", axleCode: "DRIVE", applicationCode: "REASONABLE_SHORT_HAUL", loadIndex: "167/161", speedRating: "D", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 19.5, catalogPage: 57}),
  makeCopartnerTire({slug: "copartner-cp762-295-80r22-5-20pr-295", model: "CP762", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "154/151", speedRating: "K", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 19.0, catalogPage: 59}),
  makeCopartnerTire({slug: "copartner-cp762-13r22-5-18pr-13", model: "CP762", size: "13R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "154/151", speedRating: "F", rim: "9.75", sectionWidthMm: 320, overallDiameterMm: 1124, treadDepthMm: 19.5, catalogPage: 59}),
  makeCopartnerTire({slug: "copartner-cp769-295-80r22-5-20pr", model: "CP769", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "154/151", speedRating: "K", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 20.0, catalogPage: 62}),
  makeCopartnerTire({slug: "copartner-cp769a-295-80r22-5-20pr", model: "CP769A", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "154/151", speedRating: "K", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 20.0, catalogPage: 63}),
  makeCopartnerTire({slug: "copartner-cp776-12r22-5-18pr-12", model: "CP776", size: "12R22.5", pr: "18PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "152/149", speedRating: "J", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 22.5, catalogPage: 64}),
  makeCopartnerTire({slug: "copartner-cp776-295-80r22-5-20pr-295", model: "CP776", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "154/151", speedRating: "J", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 21.0, catalogPage: 64}),
  makeCopartnerTire({slug: "copartner-cp776-315-80r22-5-22pr-315-j", model: "CP776", size: "315/80R22.5", pr: "22PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "167/164", speedRating: "J", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 22.5, catalogPage: 64}),
  makeCopartnerTire({slug: "copartner-cp776-315-80r22-5-22pr-315-d", model: "CP776", size: "315/80R22.5", pr: "22PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "167/161", speedRating: "D", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 22.5, catalogPage: 64}),
  makeCopartnerTire({slug: "copartner-cp786-12r22-5-g-20pr-12", model: "CP786", size: "12R22.5(G)", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "154/151", speedRating: "G", rim: "9.00", sectionWidthMm: 300, overallDiameterMm: 1085, treadDepthMm: 24.0, catalogPage: 67}),
  makeCopartnerTire({slug: "copartner-cp786-315-80r22-5-20pr-315", model: "CP786", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "MINING_BUILDING", loadIndex: "157/154", speedRating: "G", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1082, treadDepthMm: 24.0, catalogPage: 67}),
  makeCopartnerTire({slug: "copartner-cp159-315-80r22-5-20pr", model: "CP159", size: "315/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "WINTER", loadIndex: "157/154", speedRating: "L", rim: "9.00", sectionWidthMm: 312, overallDiameterMm: 1076, treadDepthMm: 21.0, catalogPage: 73}),
  makeCopartnerTire({slug: "copartner-cp582-295-80r22-5-20pr-295", model: "CP582", size: "295/80R22.5", pr: "20PR", axleCode: "MULTI_POSITION", applicationCode: "WINTER", loadIndex: "154/151", speedRating: "K", rim: "9.00", sectionWidthMm: 298, overallDiameterMm: 1044, treadDepthMm: 19.5, catalogPage: 74}),
  makeCopartnerTire({slug: "copartner-cp582-385-65r22-5-22pr-385", model: "CP582", size: "385/65R22.5", pr: "22PR", axleCode: "MULTI_POSITION", applicationCode: "WINTER", loadIndex: "162", speedRating: "K", rim: "11.75", sectionWidthMm: 389, overallDiameterMm: 1072, treadDepthMm: 16.5, catalogPage: 74}),
];

export const tires: Tire[] = [...existingTires, ...copartnerTires];

export type TirePattern = {
  slug: string;
  brand: string;
  model: string;
  pattern: string;
  image: string;
  alt: LocalizedText;
  description: LocalizedText;
  application: LocalizedText;
  applicationCode: string;
  serviceType: LocalizedText;
  axleCode: string;
  axle: LocalizedText;
  features: LocalizedText[];
  variants: Tire[];
  sizes: string[];
  exactSizes: string[];
  prs: string[];
};

export function getBaseSize(size: string) {
  return size.replace(/\([^)]*\)/g, "").trim();
}

function slugifyPart(value: string) {
  return value
    .toLowerCase()
    .replaceAll("++", "-plus-plus")
    .replaceAll("+", "-plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getPatternSlug(tire: Tire) {
  return `${slugifyPart(tire.brand)}-${slugifyPart(tire.model)}`;
}

function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}

export const tirePatterns: TirePattern[] = Array.from(
  tires.reduce((map, tire) => {
    const slug = getPatternSlug(tire);
    const current = map.get(slug);

    if (current) {
      current.variants.push(tire);
      current.sizes = unique([...current.sizes, getBaseSize(tire.size)]);
      current.exactSizes = unique([...current.exactSizes, tire.size]);
      current.prs = unique([...current.prs, tire.pr]);
      return map;
    }

    map.set(slug, {
      slug,
      brand: tire.brand,
      model: tire.model,
      pattern: tire.pattern,
      image: tire.image,
      alt: tire.alt,
      description: tire.description,
      application: tire.application,
      applicationCode: tire.applicationCode,
      serviceType: tire.serviceType,
      axleCode: tire.axleCode,
      axle: tire.axle,
      features: tire.features,
      variants: [tire],
      sizes: [getBaseSize(tire.size)],
      exactSizes: [tire.size],
      prs: [tire.pr],
    });

    return map;
  }, new Map<string, TirePattern>()).values()
).sort((a, b) => {
  const brandCompare = a.brand.localeCompare(b.brand);
  if (brandCompare !== 0) return brandCompare;
  return a.model.localeCompare(b.model, undefined, {numeric: true});
});

export function getTireBySlug(slug: string) {
  return tires.find((tire) => tire.slug === slug);
}

export function getTirePatternBySlug(slug: string) {
  return tirePatterns.find((pattern) => pattern.slug === slug);
}
