import type {
  Metadata,
} from "next";

import Image from "next/image";
import Link from "next/link";
import {
  notFound,
} from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";
import {
  commercialLandingPages,
  getCommercialLandingPage,
} from "@/data/commercialLandingPages";
import {
  SITE_CONFIG,
} from "@/config/site";

type PageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

const locales:
  TireLocale[] = [
  "fa",
  "en",
  "ar",
];

function getLocale(
  locale: string
): TireLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

export function generateStaticParams() {
  return locales.flatMap(
    (locale) =>
      commercialLandingPages.map(
        (page) => ({
          locale,
          slug: page.slug,
        })
      )
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {
    locale,
    slug,
  } = await params;

  const currentLocale =
    getLocale(locale);

  const page =
    getCommercialLandingPage(
      slug
    );

  if (!page) {
    return {};
  }

  const canonical =
    `${SITE_CONFIG.siteUrl}/${currentLocale}/solutions/${page.slug}`;

  const title =
    `${page.title[currentLocale]} | ${SITE_CONFIG.brandName}`;

  const description =
    page.description[
      currentLocale
    ];

  return {
    title,
    description,

    alternates: {
      canonical,
      languages: {
        fa:
          `${SITE_CONFIG.siteUrl}/fa/solutions/${page.slug}`,
        en:
          `${SITE_CONFIG.siteUrl}/en/solutions/${page.slug}`,
        ar:
          `${SITE_CONFIG.siteUrl}/ar/solutions/${page.slug}`,
        "x-default":
          `${SITE_CONFIG.siteUrl}/en/solutions/${page.slug}`,
      },
    },

    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName:
        SITE_CONFIG.brandName,
      locale:
        currentLocale === "fa"
          ? "fa_IR"
          : currentLocale === "ar"
            ? "ar"
            : "en_US",
      images: [
        {
          url:
            "/images/hero/rahvar-merged-hero.png",
          width: 1536,
          height: 1024,
          alt:
            page.title[
              currentLocale
            ],
        },
      ],
    },

    twitter: {
      card:
        "summary_large_image",
      title,
      description,
      images: [
        "/images/hero/rahvar-merged-hero.png",
      ],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview":
          "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

function getProducts(
  mode:
    | "315"
    | "axle"
    | "wholesale"
    | "service"
    | "bulk"
) {
  if (mode === "315") {
    return tirePatterns
      .filter((pattern) =>
        pattern.sizes.some(
          (size) =>
            size.includes(
              "315/80R22.5"
            )
        )
      )
      .slice(0, 6);
  }

  if (mode === "axle") {
    return tirePatterns
      .filter((pattern) =>
        [
          "DRIVE",
          "TRAILER",
          "MULTI_POSITION",
        ].includes(
          String(
            pattern.axleCode
          )
        )
      )
      .slice(0, 6);
  }

  if (mode === "service") {
    const matched =
      tirePatterns.filter(
        (pattern) => {
          const code =
            String(
              pattern.applicationCode
            ).toUpperCase();

          return (
            code.includes("LONG") ||
            code.includes("REGIONAL") ||
            code.includes("MIXED")
          );
        }
      );

    return (
      matched.length > 0
        ? matched
        : tirePatterns
    ).slice(0, 6);
  }

  return tirePatterns.slice(
    0,
    6
  );
}

const ui = {
  fa: {
    home: "خانه",
    solutions: "راهکارهای خرید",
    matched:
      "مدل‌های مرتبط از کاتالوگ",
    matchedText:
      "این بخش از دیتای فعلی کاتالوگ ساخته شده است. برای خرید نهایی، Variant و مشخصات رسمی همان مدل را بررسی کنید.",
    product:
      "مشاهده مشخصات",
    guide:
      "راهنمای فنی مرتبط",
    guideAction:
      "مطالعه راهنما",
    catalogue:
      "مشاهده کل کاتالوگ",
    quote:
      "درخواست قیمت عمده",
    wholesale:
      "شرایط فروش عمده",
    calculator:
      "محاسبه کانتینر",
    finalTitle:
      "برای سفارش واقعی، مشخصات را به RFQ تبدیل کنید",
    finalText:
      "مدل‌های موردنظر را در کاتالوگ بررسی کنید، Variant مناسب را انتخاب و درخواست قیمت را با تعداد موردنیاز ارسال کنید.",

    trustTitle:
      "قبل از سفارش چه چیزهایی باید روشن باشد؟",

    trustItems: [
      {
        title: "مشخصات دقیق",
        text: "سایز، Pattern، Variant، محور و کاربرد باید مشخص باشند.",
      },
      {
        title: "مدارک فنی",
        text: "مشخصات نهایی باید با کاتالوگ یا اسناد رسمی تولیدکننده تأیید شوند.",
      },
      {
        title: "شرایط تجاری",
        text: "MOQ، قیمت، زمان تولید، پرداخت و مقصد باید جداگانه تأیید شوند.",
      },
      {
        title: "برنامه‌ریزی حمل",
        text: "تعداد کانتینر و بارگیری نهایی باید قبل از حمل تأیید شود.",
      },
    ],

    faqTitle:
      "سؤالات رایج خریداران",

    faqText:
      "پاسخ‌های کوتاه به سؤال‌هایی که معمولاً قبل از ثبت RFQ مطرح می‌شوند.",
  },
  en: {
    home: "Home",
    solutions:
      "Buyer Solutions",
    matched:
      "Relevant Catalogue Patterns",
    matchedText:
      "This selection is generated from the current catalogue data. Confirm the exact variant and official technical specification before purchasing.",
    product:
      "View Specifications",
    guide:
      "Related Technical Guide",
    guideAction:
      "Read the Guide",
    catalogue:
      "Browse Full Catalogue",
    quote:
      "Request Wholesale Quote",
    wholesale:
      "Wholesale Information",
    calculator:
      "Container Calculator",
    finalTitle:
      "Turn the shortlist into an RFQ",
    finalText:
      "Review the patterns in the catalogue, choose the appropriate technical variant and submit the required quantity for quotation.",

    trustTitle:
      "What should be clear before an order?",

    trustItems: [
      {
        title: "Exact specification",
        text: "Size, pattern, variant, axle and application should be clearly identified.",
      },
      {
        title: "Technical documents",
        text: "Final specifications should be reconfirmed against official manufacturer documentation.",
      },
      {
        title: "Commercial terms",
        text: "MOQ, price, lead time, payment and destination should be confirmed separately.",
      },
      {
        title: "Logistics planning",
        text: "Final container and loading quantities should be confirmed before shipment.",
      },
    ],

    faqTitle:
      "Buyer FAQs",

    faqText:
      "Short answers to common questions raised before a wholesale RFQ is submitted.",
  },
  ar: {
    home: "الرئيسية",
    solutions:
      "حلول المشترين",
    matched:
      "نقشات مرتبطة من الكتالوج",
    matchedText:
      "يتم إنشاء هذا الاختيار من بيانات الكتالوج الحالية. أكد الخيار الدقيق والمواصفات الفنية الرسمية قبل الشراء.",
    product:
      "عرض المواصفات",
    guide:
      "دليل فني مرتبط",
    guideAction:
      "قراءة الدليل",
    catalogue:
      "عرض الكتالوج الكامل",
    quote:
      "طلب سعر الجملة",
    wholesale:
      "معلومات الجملة",
    calculator:
      "حاسبة الحاوية",
    finalTitle:
      "حوّل القائمة المختصرة إلى طلب سعر",
    finalText:
      "راجع النقشات في الكتالوج واختر الخيار الفني المناسب ثم أرسل الكمية المطلوبة للحصول على السعر.",

    trustTitle:
      "ما الذي يجب أن يكون واضحاً قبل الطلب؟",

    trustItems: [
      {
        title: "المواصفات الدقيقة",
        text: "يجب تحديد المقاس والنقشة والخيار والمحور والاستخدام بوضوح.",
      },
      {
        title: "الوثائق الفنية",
        text: "يجب إعادة تأكيد المواصفات النهائية من الوثائق الرسمية للشركة المصنعة.",
      },
      {
        title: "الشروط التجارية",
        text: "يجب تأكيد الحد الأدنى والسعر ومدة الإنتاج والدفع والوجهة بشكل منفصل.",
      },
      {
        title: "تخطيط الشحن",
        text: "يجب تأكيد كمية الحاوية والتحميل النهائية قبل الشحن.",
      },
    ],

    faqTitle:
      "أسئلة المشترين الشائعة",

    faqText:
      "إجابات مختصرة عن الأسئلة التي تطرح عادة قبل إرسال طلب سعر بالجملة.",
  },
} as const;

type FaqItem = {
  question: string;
  answer: string;
};

function getFaqs(
  mode:
    | "315"
    | "axle"
    | "wholesale"
    | "service"
    | "bulk",
  locale: TireLocale
): FaqItem[] {
  const fa = {
    "315": [
      {
        question:
          "آیا همه لاستیک‌های 315/80R22.5 برای یک کاربرد هستند؟",
        answer:
          "خیر. سایز یکسان می‌تواند در Patternها و Variantهای مختلف برای محور و نوع سرویس متفاوت عرضه شود. مشخصات همان Variant باید بررسی شود.",
      },
      {
        question:
          "برای مقایسه دو مدل 315/80R22.5 فقط PR کافی است؟",
        answer:
          "خیر. علاوه بر PR باید Load Index، Speed Rating، موقعیت محور، کاربرد، عمق آج و سایر مشخصات ثبت‌شده همان Variant مقایسه شوند.",
      },
      {
        question:
          "برای گرفتن قیمت عمده چه اطلاعاتی لازم است؟",
        answer:
          "بهتر است مدل یا Pattern، Variant یا سایز دقیق، تعداد موردنیاز و مقصد حمل را مشخص کنید تا RFQ دقیق‌تری ساخته شود.",
      },
    ],
    axle: [
      {
        question:
          "آیا می‌توان یک تایر را روی هر محوری نصب کرد؟",
        answer:
          "فقط در صورتی که مشخصات رسمی همان Pattern یا Variant چنین کاربردی را تأیید کند. بعضی مدل‌ها چندموقعیتی هستند و بعضی فقط برای موقعیت خاص طراحی شده‌اند.",
      },
      {
        question:
          "فرق Steer و Drive در انتخاب خرید چیست؟",
        answer:
          "موقعیت محور روی نوع Pattern و عملکرد مورد انتظار اثر دارد. انتخاب نهایی باید با توصیه رسمی تولیدکننده برای همان مدل تطبیق داده شود.",
      },
      {
        question:
          "اگر محور مشخص باشد، آیا سایز به‌تنهایی کافی است؟",
        answer:
          "خیر. سایز، رینگ، ظرفیت بار، کد سرعت، نوع مسیر و Variant واقعی نیز باید با نیاز خودرو و ناوگان تطبیق داده شوند.",
      },
    ],
    wholesale: [
      {
        question:
          "MOQ برای سفارش عمده چگونه مشخص می‌شود؟",
        answer:
          "MOQ به تأمین‌کننده، Pattern، سایز و امکان ترکیب مدل‌ها وابسته است و باید در پیشنهاد تجاری همان سفارش تأیید شود.",
      },
      {
        question:
          "آیا می‌توان چند Pattern را در یک کانتینر ترکیب کرد؟",
        answer:
          "در بعضی سفارش‌ها ممکن است، اما امکان Mix Pattern و حداقل تعداد هر مدل باید قبل از سفارش با تأمین‌کننده تأیید شود.",
      },
      {
        question:
          "قبل از پرداخت چه مدارکی باید بررسی شوند؟",
        answer:
          "مشخصات فنی Variant، اسناد یا کاتالوگ رسمی مرتبط، شرایط تجاری، زمان تولید و اطلاعات بارگیری باید با سفارش نهایی تطبیق داده شوند.",
      },
    ],
    service: [
      {
        question:
          "Long-Haul و Regional چه تفاوتی در انتخاب تایر ایجاد می‌کنند؟",
        answer:
          "نوع مسیر، سرعت، تعداد توقف، سطح جاده و شرایط کار متفاوت است؛ بنابراین Pattern باید طبق کاربرد اعلام‌شده برای همان مدل انتخاب شود.",
      },
      {
        question:
          "آیا تایر Mixed Service برای همه مسیرها مناسب است؟",
        answer:
          "خیر. عنوان Mixed Service به‌تنهایی کافی نیست و باید محدودیت‌ها و کاربرد رسمی همان Pattern و Variant بررسی شود.",
      },
      {
        question:
          "برای ناوگان بین‌شهری چه اطلاعاتی مهم‌تر است؟",
        answer:
          "نوع محور، بار، سرعت، مسیر، سایز و مشخصات Variant باید در کنار هم بررسی شوند؛ نه فقط نام کاربرد.",
      },
    ],
    bulk: [
      {
        question:
          "تعداد تایر در 40HQ ثابت است؟",
        answer:
          "خیر. ظرفیت واقعی به سایز، Pattern، ابعاد، روش بسته‌بندی، وزن و شیوه بارگیری بستگی دارد و باید برای سفارش نهایی تأیید شود.",
      },
      {
        question:
          "Calculator سایت عدد نهایی کانتینر را تضمین می‌کند؟",
        answer:
          "خیر. Calculator برای برآورد اولیه است. تعداد نهایی باید قبل از پرداخت و بارگیری توسط تأمین‌کننده تأیید شود.",
      },
      {
        question:
          "برای برنامه‌ریزی سفارش کانتینری چه اطلاعاتی لازم است؟",
        answer:
          "تعداد هر Pattern، وزن خالص و ناخالص، CBM، روش بسته‌بندی، MOQ و امکان Mix Pattern از اطلاعات اصلی هستند.",
      },
    ],
  } as const;

  const en = {
    "315": [
      {
        question:
          "Are all 315/80R22.5 truck tires intended for the same use?",
        answer:
          "No. The same size can be offered in different patterns and variants for different axle positions and service applications. The exact variant specification should be checked.",
      },
      {
        question:
          "Is PR enough to compare two 315/80R22.5 models?",
        answer:
          "No. PR should be considered together with load index, speed rating, axle position, application, tread depth and the other recorded variant specifications.",
      },
      {
        question:
          "What information is useful for a wholesale quote?",
        answer:
          "Provide the model or pattern, exact size or variant, required quantity and shipping destination so the RFQ can be more specific.",
      },
    ],
    axle: [
      {
        question:
          "Can the same truck tire be used on every axle?",
        answer:
          "Only when the official specification for that pattern or variant allows it. Some patterns are multi-position while others are designed for a specific axle role.",
      },
      {
        question:
          "Why does steer versus drive position matter when buying?",
        answer:
          "Axle position affects the expected pattern and operating role. Final selection should follow the manufacturer-stated application for the exact model.",
      },
      {
        question:
          "If the axle is known, is size alone enough?",
        answer:
          "No. Size, rim, load capacity, speed rating, route conditions and the exact variant should also match the vehicle and fleet requirement.",
      },
    ],
    wholesale: [
      {
        question:
          "How is MOQ determined for a wholesale order?",
        answer:
          "MOQ depends on the supplier, pattern, size and whether mixed-pattern loading is available. It should be confirmed in the commercial offer for the specific order.",
      },
      {
        question:
          "Can different tire patterns be mixed in one container?",
        answer:
          "Sometimes, but mixed-pattern loading and the minimum quantity per pattern should be confirmed with the supplier before ordering.",
      },
      {
        question:
          "What should be checked before payment?",
        answer:
          "The exact variant specification, relevant official technical documents, commercial terms, production lead time and loading information should all match the final order.",
      },
    ],
    service: [
      {
        question:
          "How do long-haul and regional applications affect tire selection?",
        answer:
          "Route type, speed, stop-start frequency, road surface and operating conditions differ, so the pattern should be selected according to the stated application for that model.",
      },
      {
        question:
          "Is a mixed-service tire suitable for every route?",
        answer:
          "No. The mixed-service label alone is not enough; the official application and limitations of the exact pattern and variant should be reviewed.",
      },
      {
        question:
          "What matters most for intercity fleet selection?",
        answer:
          "Axle, load, speed, route, size and exact variant specification should be considered together rather than relying on the application label alone.",
      },
    ],
    bulk: [
      {
        question:
          "Is the number of tires in a 40HQ fixed?",
        answer:
          "No. Actual capacity depends on size, pattern dimensions, packing method, weight and loading practice, and should be confirmed for the final order.",
      },
      {
        question:
          "Does the website calculator guarantee final container quantity?",
        answer:
          "No. The calculator is for initial planning. Final loading quantity should be confirmed by the supplier before payment and loading.",
      },
      {
        question:
          "What information is needed for container-order planning?",
        answer:
          "Quantity per pattern, net and gross weight, CBM, packing method, MOQ and mixed-pattern rules are among the key inputs.",
      },
    ],
  } as const;

  const ar = {
    "315": [
      {
        question:
          "هل كل إطارات 315/80R22.5 مخصصة لنفس الاستخدام؟",
        answer:
          "لا. قد يتوفر المقاس نفسه بنقشات وخيارات مختلفة لمحاور وأنواع تشغيل مختلفة، لذلك يجب مراجعة مواصفات الخيار الدقيق.",
      },
      {
        question:
          "هل PR وحده كافٍ لمقارنة موديلين 315/80R22.5؟",
        answer:
          "لا. يجب مقارنة PR مع مؤشر الحمولة ورمز السرعة وموضع المحور والاستخدام وعمق النقشة وبقية مواصفات الخيار.",
      },
      {
        question:
          "ما المعلومات المفيدة للحصول على سعر جملة؟",
        answer:
          "حدد الموديل أو النقشة والمقاس أو الخيار الدقيق والكمية المطلوبة ووجهة الشحن للحصول على طلب سعر أكثر دقة.",
      },
    ],
    axle: [
      {
        question:
          "هل يمكن استخدام الإطار نفسه على كل المحاور؟",
        answer:
          "فقط إذا كانت المواصفات الرسمية للنقشة أو الخيار تسمح بذلك. بعض النقشات متعددة المواضع وبعضها مصمم لمحور محدد.",
      },
      {
        question:
          "لماذا يهم الفرق بين محور التوجيه والدفع عند الشراء؟",
        answer:
          "يؤثر موضع المحور في النقشة والدور التشغيلي المتوقع، ويجب أن يتبع الاختيار النهائي استخدام الشركة المصنعة للموديل المحدد.",
      },
      {
        question:
          "إذا كان المحور معروفاً، هل المقاس وحده يكفي؟",
        answer:
          "لا. يجب أيضاً مطابقة الجنط والحمولة والسرعة والطريق والخيار الدقيق مع المركبة واحتياجات الأسطول.",
      },
    ],
    wholesale: [
      {
        question:
          "كيف يتم تحديد MOQ للطلب بالجملة؟",
        answer:
          "يعتمد الحد الأدنى على المورد والنقشة والمقاس وإمكانية خلط الموديلات، ويجب تأكيده في العرض التجاري الخاص بالطلب.",
      },
      {
        question:
          "هل يمكن خلط عدة نقشات في حاوية واحدة؟",
        answer:
          "قد يكون ذلك ممكناً في بعض الطلبات، لكن يجب تأكيد إمكانية الخلط والحد الأدنى لكل نقشة مع المورد قبل الطلب.",
      },
      {
        question:
          "ما الذي يجب مراجعته قبل الدفع؟",
        answer:
          "يجب مطابقة مواصفات الخيار الدقيقة والوثائق الفنية الرسمية والشروط التجارية ومدة الإنتاج ومعلومات التحميل مع الطلب النهائي.",
      },
    ],
    service: [
      {
        question:
          "كيف يؤثر Long-Haul وRegional في اختيار الإطار؟",
        answer:
          "يختلف نوع الطريق والسرعة والتوقف وسطح الطريق وظروف التشغيل، لذلك يجب اختيار النقشة وفق الاستخدام المعلن للموديل.",
      },
      {
        question:
          "هل إطار Mixed Service مناسب لكل الطرق؟",
        answer:
          "لا. اسم الاستخدام وحده لا يكفي ويجب مراجعة التطبيق الرسمي وحدود النقشة والخيار الدقيق.",
      },
      {
        question:
          "ما الأهم لاختيار إطارات أسطول بين المدن؟",
        answer:
          "يجب النظر إلى المحور والحمولة والسرعة والطريق والمقاس ومواصفات الخيار معاً وليس إلى اسم الاستخدام فقط.",
      },
    ],
    bulk: [
      {
        question:
          "هل عدد الإطارات في 40HQ ثابت؟",
        answer:
          "لا. تعتمد السعة الفعلية على المقاس وأبعاد النقشة وطريقة التعبئة والوزن وطريقة التحميل، ويجب تأكيدها للطلب النهائي.",
      },
      {
        question:
          "هل تضمن حاسبة الموقع العدد النهائي للحاوية؟",
        answer:
          "لا. الحاسبة للتقدير الأولي فقط، ويجب أن يؤكد المورد كمية التحميل النهائية قبل الدفع والتحميل.",
      },
      {
        question:
          "ما المعلومات اللازمة لتخطيط طلب حاوية؟",
        answer:
          "تشمل المعلومات المهمة كمية كل نقشة والوزن الصافي والإجمالي وCBM وطريقة التعبئة وMOQ وقواعد خلط النقشات.",
      },
    ],
  } as const;

  const source =
    locale === "fa"
      ? fa
      : locale === "ar"
        ? ar
        : en;

  return [...source[mode]];
}

export default async function CommercialLandingPage({
  params,
}: PageProps) {
  const {
    locale,
    slug,
  } = await params;

  const currentLocale =
    getLocale(locale);

  const page =
    getCommercialLandingPage(
      slug
    );

  if (!page) {
    notFound();
  }

  const t =
    ui[currentLocale];

  const products =
    getProducts(
      page.productMode
    );

  const faqs =
    getFaqs(
      page.productMode,
      currentLocale
    );

  const canonical =
    `${SITE_CONFIG.siteUrl}/${currentLocale}/solutions/${page.slug}`;

  const breadcrumbSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "BreadcrumbList",
    itemListElement: [
      {
        "@type":
          "ListItem",
        position: 1,
        name: t.home,
        item:
          `${SITE_CONFIG.siteUrl}/${currentLocale}`,
      },
      {
        "@type":
          "ListItem",
        position: 2,
        name: t.solutions,
        item: canonical,
      },
      {
        "@type":
          "ListItem",
        position: 3,
        name:
          page.title[
            currentLocale
          ],
        item: canonical,
      },
    ],
  };

  const webPageSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "WebPage",
    name:
      page.title[
        currentLocale
      ],
    description:
      page.description[
        currentLocale
      ],
    url: canonical,
    isPartOf: {
      "@type":
        "WebSite",
      name:
        SITE_CONFIG.brandName,
      url:
        SITE_CONFIG.siteUrl,
    },
  };

  const itemListSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "ItemList",
    itemListElement:
      products.map(
        (product, index) => ({
          "@type":
            "ListItem",
          position:
            index + 1,
          name:
            `${product.brand} ${product.model}`,
          url:
            `${SITE_CONFIG.siteUrl}/${currentLocale}/products/${product.slug}`,
        })
      ),
  };

  const faqSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "FAQPage",
    mainEntity:
      faqs.map(
        (item) => ({
          "@type":
            "Question",
          name:
            item.question,
          acceptedAnswer: {
            "@type":
              "Answer",
            text:
              item.answer,
          },
        })
      ),
  };

  const productsFirst =
    page.productMode === "315";

  const productSection =
    products.length > 0 ? (
      <section className="border-y border-black/5 bg-white py-7 md:py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-xl font-black md:text-2xl">
                {t.matched}
              </h2>

              <p className="mt-1.5 text-[13px] leading-6 text-[#52606D]">
                {t.matchedText}
              </p>
            </div>

            <Link
              href={`/${currentLocale}/products`}
              className="inline-flex w-fit rounded-lg border border-[#0E1B2A]/10 bg-[#F7F4EE] px-3.5 py-2 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
            >
              {t.catalogue}
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(
              (product) => (
                <Link
                  key={product.slug}
                  href={`/${currentLocale}/products/${product.slug}`}
                  className="group flex min-h-[154px] gap-3 rounded-2xl border border-black/7 bg-[#F7F4EE] p-3 transition hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:bg-white hover:shadow-[0_10px_24px_rgba(14,27,42,0.07)]"
                >
                  <div className="relative h-[126px] w-[112px] shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={product.image}
                      alt={product.alt[currentLocale]}
                      fill
                      sizes="112px"
                      className="object-contain p-2.5"
                    />
                  </div>

                  <div className="min-w-0 py-1">
                    <p className="text-[10px] font-black tracking-[0.12em] text-[#F28C28]">
                      {product.brand}
                    </p>

                    <h3 className="mt-1 text-base font-black text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                      {product.model}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-[#52606D]">
                      {product.axle[currentLocale]} · {product.application[currentLocale]}
                    </p>

                    <p className="mt-2 text-[11px] font-black text-[#0E1B2A]">
                      {t.product} →
                    </p>
                  </div>
                </Link>
              )
            )}
          </div>

        </div>
      </section>
    ) : null;

  const informationSection = (
    <section className="py-7 md:py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">

        <div
          className={
            page.sections.length > 1
              ? "grid gap-4 lg:grid-cols-2"
              : "grid gap-4"
          }
        >
          {page.sections.map(
            (
              section,
              index
            ) => (
              <div
                key={
                  section.heading[
                    currentLocale
                  ]
                }
                className="rounded-2xl border border-black/6 bg-white p-5 shadow-[0_8px_24px_rgba(14,27,42,0.035)] md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-black leading-tight md:text-2xl">
                    {section.heading[currentLocale]}
                  </h2>

                  <span className="shrink-0 rounded-full bg-[#14757A]/8 px-2.5 py-1 text-[10px] font-black tracking-[0.08em] text-[#14757A]">
                    0{index + 1}
                  </span>
                </div>

                {section.paragraphs.length > 0 && (
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map(
                      (
                        paragraph,
                        paragraphIndex
                      ) => (
                        <p
                          key={paragraphIndex}
                          className="text-[13px] leading-6 text-[#52606D] md:text-sm"
                        >
                          {paragraph[currentLocale]}
                        </p>
                      )
                    )}
                  </div>
                )}

                {section.bullets &&
                  section.bullets.length > 0 && (
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {section.bullets.map(
                        (
                          bullet,
                          bulletIndex
                        ) => (
                          <li
                            key={bulletIndex}
                            className="flex min-h-[52px] items-start gap-2.5 rounded-xl border border-black/4 bg-[#F7F4EE] px-3 py-2.5 text-[12px] font-bold leading-5 text-[#334155]"
                          >
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]" />
                            <span>
                              {bullet[currentLocale]}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  )}
              </div>
            )
          )}
        </div>

      </div>
    </section>
  );

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              webPageSchema
            ),
        }}
      />

      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                itemListSchema
              ),
          }}
        />
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              faqSchema
            ),
        }}
      />

      <Header />

      {/* Compact commercial hero */}
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-7 pt-[88px] text-white md:pb-8 md:pt-[96px]">

        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#14757A]/18 blur-[95px]" />
        <div className="absolute -bottom-32 left-8 h-56 w-56 rounded-full bg-[#F28C28]/10 blur-[95px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-black text-white/42"
          >
            <Link
              href={`/${currentLocale}`}
              className="transition hover:text-[#F28C28]"
            >
              {t.home}
            </Link>

            <span className="text-white/18">
              /
            </span>

            <span className="text-white/62">
              {t.solutions}
            </span>
          </nav>

          <div className="mt-4 max-w-4xl">

            <p className="text-[11px] font-black tracking-[0.15em] text-[#F28C28] sm:text-xs">
              {page.eyebrow[currentLocale]}
            </p>

            <h1 className="mt-2.5 text-[32px] font-black leading-[1.13] sm:text-[40px] md:text-[46px]">
              {page.title[currentLocale]}
            </h1>

            <p className="mt-3 max-w-3xl text-[13px] leading-6 text-white/68 md:text-sm">
              {page.description[currentLocale]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href={`/${currentLocale}/products`}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#F28C28] px-4.5 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
              >
                {t.catalogue}
              </Link>

              <Link
                href={`/${currentLocale}/quote`}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-white/18 bg-white/5 px-4.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.quote}
              </Link>
            </div>

          </div>

        </div>

      </section>

      <article>

        {/* Short intro */}
        <section className="border-b border-black/5 bg-white py-5 md:py-6">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <p className="max-w-4xl text-[13px] leading-7 text-[#334155] md:text-sm">
                {page.intro[currentLocale]}
              </p>

              <div className="hidden h-10 w-px bg-black/8 lg:block" />
            </div>
          </div>
        </section>

        {/* Trust / order-readiness signals */}
        <section className="border-b border-black/5 bg-[#F7F4EE] py-5 md:py-6">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">

            <div className="mb-3">
              <h2 className="text-lg font-black text-[#0E1B2A] md:text-xl">
                {t.trustTitle}
              </h2>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.trustItems.map(
                (item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-black/6 bg-white px-3.5 py-3.5 shadow-[0_5px_16px_rgba(14,27,42,0.03)]"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14757A]/10 text-[10px] font-black text-[#14757A]">
                        ✓
                      </span>

                      <div>
                        <h3 className="text-[12px] font-black text-[#0E1B2A]">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-[11px] leading-5 text-[#52606D]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>

          </div>
        </section>

        {productsFirst && productSection}

        {informationSection}

        {!productsFirst && productSection}

        {page.primaryGuideSlug && (
          <section className="border-t border-black/5 bg-white py-6">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">

              <div className="rounded-2xl border border-[#14757A]/14 bg-[#14757A]/6 px-4 py-4 md:flex md:items-center md:justify-between md:gap-6 md:px-5">

                <div>
                  <p className="text-[10px] font-black tracking-[0.13em] text-[#14757A]">
                    {t.guide}
                  </p>

                  <p className="mt-1.5 text-[13px] font-bold leading-6 text-[#334155]">
                    {page.title[currentLocale]}
                  </p>
                </div>

                <Link
                  href={`/${currentLocale}/guides/${page.primaryGuideSlug}`}
                  className="mt-3 inline-flex rounded-lg bg-[#14757A] px-4 py-2.5 text-xs font-black text-white transition hover:opacity-90 md:mt-0"
                >
                  {t.guideAction}
                </Link>

              </div>

            </div>
          </section>
        )}

        {/* Buyer FAQ */}
        <section className="border-t border-black/5 bg-white py-7 md:py-8">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">

            <div className="max-w-2xl">
              <h2 className="text-xl font-black text-[#0E1B2A] md:text-2xl">
                {t.faqTitle}
              </h2>

              <p className="mt-1.5 text-[13px] leading-6 text-[#52606D]">
                {t.faqText}
              </p>
            </div>

            <div className="mt-4 grid gap-2.5 lg:grid-cols-3">
              {faqs.map(
                (item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-black/7 bg-[#F7F4EE] px-4 py-3.5 open:bg-white open:shadow-[0_8px_24px_rgba(14,27,42,0.05)]"
                  >
                    <summary className="cursor-pointer list-none text-[13px] font-black leading-6 text-[#0E1B2A] marker:hidden">
                      <span className="flex items-start justify-between gap-3">
                        <span>
                          {item.question}
                        </span>

                        <span className="mt-0.5 text-[#F28C28] transition group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>

                    <p className="mt-2.5 border-t border-black/6 pt-2.5 text-[12px] leading-6 text-[#52606D]">
                      {item.answer}
                    </p>
                  </details>
                )
              )}
            </div>

          </div>
        </section>

        {/* Final conversion CTA */}
        <section className="bg-[#0E1B2A] py-7 text-white md:py-8">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">

            <div className="md:flex md:items-center md:justify-between md:gap-8">

              <div className="max-w-2xl">
                <h2 className="text-xl font-black md:text-2xl">
                  {t.finalTitle}
                </h2>

                <p className="mt-1.5 text-[13px] leading-6 text-white/56">
                  {t.finalText}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5 md:mt-0 md:justify-end">
                <Link
                  href={`/${currentLocale}/wholesale`}
                  className="rounded-lg border border-white/14 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  {t.wholesale}
                </Link>

                {page.productMode === "bulk" && (
                  <Link
                    href={`/${currentLocale}/container-calculator`}
                    className="rounded-lg border border-white/14 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
                  >
                    {t.calculator}
                  </Link>
                )}

                <Link
                  href={`/${currentLocale}/quote`}
                  className="rounded-lg bg-[#F28C28] px-4 py-2.5 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
                >
                  {t.quote}
                </Link>
              </div>

            </div>

          </div>
        </section>

      </article>

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}
