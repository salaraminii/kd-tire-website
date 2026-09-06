export type CommercialLocale =
  | "fa"
  | "en"
  | "ar";

type Localized = {
  fa: string;
  en: string;
  ar: string;
};

export type CommercialSection = {
  heading: Localized;
  paragraphs: Localized[];
  bullets?: Localized[];
};

export type CommercialLandingPage = {
  slug: string;
  eyebrow: Localized;
  title: Localized;
  description: Localized;
  intro: Localized;
  sections: CommercialSection[];
  productMode:
    | "315"
    | "axle"
    | "wholesale"
    | "service"
    | "bulk";
  primaryGuideSlug?: string;
};

export const commercialLandingPages:
  CommercialLandingPage[] = [
  {
    slug: "315-80r22-5-truck-tires",
    eyebrow: {
      fa: "سایز تجاری",
      en: "Commercial Size",
      ar: "مقاس تجاري",
    },
    title: {
      fa: "لاستیک کامیون 315/80R22.5 برای خرید عمده",
      en: "315/80R22.5 Truck Tires for Wholesale Buyers",
      ar: "إطارات شاحنات 315/80R22.5 للشراء بالجملة",
    },
    description: {
      fa: "مدل‌های موجود 315/80R22.5 را بر اساس محور، کاربرد و مشخصات فنی بررسی کنید و برای سفارش عمده درخواست قیمت بفرستید.",
      en: "Review available 315/80R22.5 truck tire patterns by axle, application and technical specification, then request a wholesale quote.",
      ar: "راجع أنماط إطارات الشاحنات 315/80R22.5 حسب المحور والاستخدام والمواصفات الفنية ثم اطلب عرض سعر بالجملة.",
    },
    intro: {
      fa: "315/80R22.5 یکی از سایزهای مهم در بخش کامیون سنگین است، اما انتخاب فقط بر اساس سایز کافی نیست. Pattern، موقعیت محور، PR، شاخص بار، کد سرعت و نوع سرویس باید با نیاز واقعی ناوگان تطبیق داده شوند.",
      en: "315/80R22.5 is an important heavy-truck size, but size alone is not enough for selection. Pattern, axle position, PR, load index, speed rating and service type should all match the fleet requirement.",
      ar: "يعد 315/80R22.5 من المقاسات المهمة للشاحنات الثقيلة، لكن المقاس وحده لا يكفي. يجب مطابقة النقشة والمحور وPR ومؤشر الحمولة ورمز السرعة ونوع التشغيل مع احتياجات الأسطول.",
    },
    productMode: "315",
    primaryGuideSlug:
      "315-80r22-5-truck-tire-guide",
    sections: [
      {
        heading: {
          fa: "برای مقایسه 315/80R22.5 چه چیزهایی مهم است؟",
          en: "What matters when comparing 315/80R22.5 tires?",
          ar: "ما المهم عند مقارنة إطارات 315/80R22.5؟",
        },
        paragraphs: [
          {
            fa: "دو تایر با سایز یکسان می‌توانند برای محور و شرایط کاری متفاوت طراحی شده باشند. مشخصات Variant واقعی و کاتالوگ رسمی تولیدکننده باید مبنای تصمیم خرید باشد.",
            en: "Two tires with the same size can be designed for different axle positions and operating conditions. The exact variant specification and official manufacturer catalogue should guide the purchasing decision.",
            ar: "قد يكون إطاران بالمقاس نفسه مصممين لمحاور وظروف تشغيل مختلفة. يجب الاعتماد على مواصفات الخيار الدقيق وكتالوج الشركة المصنعة الرسمي عند الشراء.",
          },
        ],
        bullets: [
          {
            fa: "محور توصیه‌شده: فرمان، محرک، تریلر یا چندموقعیتی",
            en: "Recommended axle: steer, drive, trailer or multi-position",
            ar: "المحور الموصى به: توجيه أو دفع أو مقطورة أو متعدد المواضع",
          },
          {
            fa: "PR، Load Index و Speed Rating",
            en: "PR, load index and speed rating",
            ar: "PR ومؤشر الحمولة وتصنيف السرعة",
          },
          {
            fa: "عمق آج و رینگ پیشنهادی",
            en: "Tread depth and recommended rim",
            ar: "عمق النقشة والجنط الموصى به",
          },
        ],
      },
      {
        heading: {
          fa: "برای سفارش عمده چگونه shortlist بسازیم؟",
          en: "How should a wholesale buyer build a shortlist?",
          ar: "كيف ينشئ المشتري بالجملة قائمة مختصرة؟",
        },
        paragraphs: [
          {
            fa: "ابتدا کاربرد و محور را مشخص کنید، سپس فقط Variantهایی را مقایسه کنید که نیاز بار و سرعت شما را پوشش می‌دهند. بعد از آن MOQ، ظرفیت کانتینر، زمان تولید و شرایط پرداخت را وارد مقایسه تجاری کنید.",
            en: "Start with axle and application, then compare only variants that meet the required load and speed conditions. After that, add MOQ, container capacity, lead time and payment terms to the commercial comparison.",
            ar: "ابدأ بالمحور والاستخدام ثم قارن فقط الخيارات التي تلبي متطلبات الحمولة والسرعة، وبعد ذلك أضف الحد الأدنى للطلب وسعة الحاوية ومدة الإنتاج وشروط الدفع إلى المقارنة التجارية.",
          },
        ],
      },
    ],
  },

  {
    slug: "truck-tires-by-axle",
    eyebrow: {
      fa: "انتخاب بر اساس محور",
      en: "Axle Selection",
      ar: "الاختيار حسب المحور",
    },
    title: {
      fa: "لاستیک Steer، Drive و Trailer برای کامیون",
      en: "Steer, Drive and Trailer Truck Tires",
      ar: "إطارات Steer وDrive وTrailer للشاحنات",
    },
    description: {
      fa: "برای انتخاب لاستیک کامیون، موقعیت محور را با Pattern و کاربرد پیشنهادی تولیدکننده تطبیق دهید و مدل‌های موجود را مقایسه کنید.",
      en: "Match truck tire axle position with the manufacturer-recommended pattern and application, then compare available commercial tire models.",
      ar: "طابق موضع محور إطار الشاحنة مع النقشة والاستخدام الموصى بهما من الشركة المصنعة ثم قارن الموديلات المتاحة.",
    },
    intro: {
      fa: "محور فرمان، محرک و تریلر وظایف متفاوتی دارند. بعضی Patternها چندموقعیتی هستند، اما مناسب بودن یک تایر برای محور خاص باید از مشخصات رسمی همان مدل تأیید شود.",
      en: "Steer, drive and trailer positions perform different jobs. Some patterns are multi-position, but suitability for a specific axle should be confirmed from the official specification for that model.",
      ar: "تؤدي مواضع التوجيه والدفع والمقطورة وظائف مختلفة. بعض النقشات متعددة المواضع، لكن ملاءمة الإطار لمحور معين يجب تأكيدها من المواصفات الرسمية للموديل.",
    },
    productMode: "axle",
    primaryGuideSlug:
      "steer-drive-trailer-tire-guide",
    sections: [
      {
        heading: {
          fa: "چرا محور در انتخاب تایر مهم است؟",
          en: "Why axle position matters",
          ar: "لماذا موضع المحور مهم؟",
        },
        paragraphs: [
          {
            fa: "تایر محور فرمان روی هدایت و پایداری اثر مستقیم دارد، تایر محور محرک باید نیروی کشش را منتقل کند و تایر تریلر برای باربری و حرکت آزاد تریلر انتخاب می‌شود.",
            en: "Steer tires directly affect directional control, drive tires transmit traction, and trailer tires are selected for load-carrying and free-rolling trailer positions.",
            ar: "تؤثر إطارات التوجيه مباشرة في التحكم، وتنقل إطارات الدفع قوة الجر، بينما تختار إطارات المقطورة للتحميل والدحرجة الحرة.",
          },
        ],
      },
      {
        heading: {
          fa: "قبل از سفارش چه چیزی را تأیید کنیم؟",
          en: "What should be confirmed before ordering?",
          ar: "ما الذي يجب تأكيده قبل الطلب؟",
        },
        paragraphs: [],
        bullets: [
          {
            fa: "Axle position رسمی Pattern",
            en: "Official axle position for the pattern",
            ar: "موضع المحور الرسمي للنقشة",
          },
          {
            fa: "سایز و رینگ سازگار با خودرو",
            en: "Vehicle-compatible size and rim",
            ar: "المقاس والجنط المتوافقان مع المركبة",
          },
          {
            fa: "ظرفیت بار و محدودیت سرعت Variant",
            en: "Variant load and speed limits",
            ar: "حدود الحمولة والسرعة للخيار",
          },
          {
            fa: "نوع مسیر و سرویس واقعی ناوگان",
            en: "Actual route and fleet service",
            ar: "نوع الطريق وتشغيل الأسطول الفعلي",
          },
        ],
      },
    ],
  },

  {
    slug: "wholesale-truck-tire-supplier",
    eyebrow: {
      fa: "تأمین B2B",
      en: "B2B Supply",
      ar: "توريد B2B",
    },
    title: {
      fa: "تأمین و فروش عمده لاستیک کامیون",
      en: "Wholesale Truck Tire Supplier for B2B Buyers",
      ar: "مورد إطارات شاحنات بالجملة للمشترين التجاريين",
    },
    description: {
      fa: "برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌ها: کاتالوگ لاستیک کامیون را بررسی کنید، مشخصات فنی را مقایسه و درخواست قیمت عمده ارسال کنید.",
      en: "For distributors, transport companies and fleets: review truck tire patterns, compare technical specifications and submit a wholesale quote request.",
      ar: "للموزعين وشركات النقل والأساطيل: راجع أنماط إطارات الشاحنات وقارن المواصفات الفنية وأرسل طلب سعر بالجملة.",
    },
    intro: {
      fa: "در خرید B2B لاستیک کامیون، قیمت تنها یکی از متغیرهاست. مشخصات دقیق، MOQ، ظرفیت بارگیری، زمان تولید، تاریخ تولید، اسناد فنی و شرایط پرداخت باید کنار هم بررسی شوند.",
      en: "In B2B truck tire purchasing, price is only one variable. Exact specification, MOQ, loading capacity, production lead time, production date, technical documents and payment terms should be reviewed together.",
      ar: "في شراء إطارات الشاحنات B2B، السعر متغير واحد فقط. يجب مراجعة المواصفات الدقيقة والحد الأدنى للطلب وسعة التحميل ومدة الإنتاج وتاريخ الإنتاج والوثائق الفنية وشروط الدفع معاً.",
    },
    productMode: "wholesale",
    sections: [
      {
        heading: {
          fa: "فرایند خرید عمده بهتر چگونه است؟",
          en: "What does a better wholesale process look like?",
          ar: "كيف تبدو عملية شراء جملة أفضل؟",
        },
        paragraphs: [
          {
            fa: "بهتر است RFQ بر اساس سایز، Pattern، Variant و تعداد موردنیاز ساخته شود تا قیمت و شرایط تجاری برای همان مشخصات دقیق دریافت شود.",
            en: "A better RFQ is built around the exact size, pattern, variant and required quantity so commercial terms can be quoted against a precise specification.",
            ar: "يفضل إعداد طلب السعر حسب المقاس والنقشة والخيار والكمية المطلوبة حتى يتم تسعير الشروط التجارية على مواصفات دقيقة.",
          },
        ],
        bullets: [
          {
            fa: "FOB / CIF و بندر مقصد",
            en: "FOB / CIF and destination port",
            ar: "FOB / CIF وميناء الوصول",
          },
          {
            fa: "MOQ و امکان Mix Pattern",
            en: "MOQ and mixed-pattern loading",
            ar: "الحد الأدنى وإمكانية خلط النقشات",
          },
          {
            fa: "ظرفیت 40HQ و وزن/CBM",
            en: "40HQ loading quantity and weight/CBM",
            ar: "كمية تحميل 40HQ والوزن/CBM",
          },
          {
            fa: "Lead time، payment و تولید جدید",
            en: "Lead time, payment and fresh production",
            ar: "مدة الإنتاج والدفع والإنتاج الحديث",
          },
        ],
      },
      {
        heading: {
          fa: "RAHVAR TIRE چه کمکی می‌کند؟",
          en: "How RAHVAR TIRE supports the process",
          ar: "كيف يدعم RAHVAR TIRE العملية؟",
        },
        paragraphs: [
          {
            fa: "ساختار سایت برای shortlist کردن Patternها، بررسی Variantهای ثبت‌شده و جمع‌کردن درخواست قیمت در یک RFQ طراحی شده است. مشخصات فنی باید قبل از سفارش نهایی با اسناد رسمی تأیید شوند.",
            en: "The website is structured to shortlist patterns, review recorded variants and combine selected products into one RFQ. Technical specifications should be reconfirmed against official documentation before the final order.",
            ar: "تم تصميم الموقع لإنشاء قائمة مختصرة من النقشات ومراجعة الخيارات المسجلة وتجميع المنتجات المحددة في طلب سعر واحد. يجب إعادة تأكيد المواصفات الفنية من الوثائق الرسمية قبل الطلب النهائي.",
          },
        ],
      },
    ],
  },

  {
    slug: "long-haul-regional-mixed-service",
    eyebrow: {
      fa: "نوع سرویس",
      en: "Service Application",
      ar: "نوع التشغيل",
    },
    title: {
      fa: "لاستیک کامیون Long-Haul، Regional و Mixed Service",
      en: "Long-Haul, Regional and Mixed-Service Truck Tires",
      ar: "إطارات شاحنات للمسافات الطويلة والإقليمي والاستخدام المختلط",
    },
    description: {
      fa: "Patternهای لاستیک کامیون را بر اساس کاربرد واقعی مسیر، محور، بار و مشخصات فنی مقایسه کنید؛ از Long-Haul تا Regional و Mixed Service.",
      en: "Compare truck tire patterns by real route application, axle, load and technical specification, from long-haul to regional and mixed service.",
      ar: "قارن أنماط إطارات الشاحنات حسب الاستخدام الفعلي للطريق والمحور والحمولة والمواصفات، من المسافات الطويلة إلى الإقليمي والاستخدام المختلط.",
    },
    intro: {
      fa: "یک Pattern مناسب جاده طولانی لزوماً بهترین انتخاب برای مسیر منطقه‌ای یا سرویس ترکیبی نیست. نوع مسیر، توقف و حرکت، سرعت، سطح جاده، بار و محور باید در انتخاب لحاظ شوند.",
      en: "A pattern suited to long-distance highway operation is not automatically the best choice for regional or mixed service. Route type, stop-start use, speed, road surface, load and axle position all matter.",
      ar: "النقشة المناسبة للطرق الطويلة ليست بالضرورة الخيار الأفضل للخدمة الإقليمية أو المختلطة. يجب مراعاة نوع الطريق والتوقف والانطلاق والسرعة وسطح الطريق والحمولة والمحور.",
    },
    productMode: "service",
    primaryGuideSlug:
      "long-haul-regional-mixed-service-truck-tires",
    sections: [
      {
        heading: {
          fa: "Long-Haul",
          en: "Long-Haul",
          ar: "المسافات الطويلة",
        },
        paragraphs: [
          {
            fa: "در سرویس مسافت طولانی، سازگاری Pattern با سرعت و کارکرد پیوسته بزرگراهی اهمیت دارد. مشخصات Variant و محدودیت‌های بار و سرعت باید دقیق بررسی شوند.",
            en: "For long-haul service, pattern suitability for sustained highway operation and speed is important. Variant load and speed limits should be checked carefully.",
            ar: "في خدمة المسافات الطويلة، تهم ملاءمة النقشة للتشغيل المستمر على الطرق السريعة والسرعة، ويجب مراجعة حدود الحمولة والسرعة بدقة.",
          },
        ],
      },
      {
        heading: {
          fa: "Regional و Mixed Service",
          en: "Regional and Mixed Service",
          ar: "الإقليمي والاستخدام المختلط",
        },
        paragraphs: [
          {
            fa: "مسیرهای منطقه‌ای و ترکیبی ممکن است توقف بیشتر، پیچ، سطح جاده متنوع یا بخش‌های غیرآسفالتی داشته باشند. Pattern باید بر اساس توصیه رسمی سازنده برای همان کاربرد انتخاب شود.",
            en: "Regional and mixed routes can involve more stopping, turning, varied road surfaces or occasional non-paved sections. Pattern selection should follow the manufacturer’s stated application.",
            ar: "قد تشمل الطرق الإقليمية والمختلطة توقفاً أكثر ومنعطفات وأسطحاً متنوعة أو أجزاء غير معبدة، لذا يجب اختيار النقشة وفق استخدام الشركة المصنعة المعلن.",
          },
        ],
      },
    ],
  },

  {
    slug: "bulk-container-truck-tire-orders",
    eyebrow: {
      fa: "برنامه‌ریزی سفارش",
      en: "Order Planning",
      ar: "تخطيط الطلب",
    },
    title: {
      fa: "برنامه‌ریزی سفارش عمده و کانتینر لاستیک کامیون",
      en: "Bulk Truck Tire & Container Order Planning",
      ar: "تخطيط طلبات إطارات الشاحنات والحاويات بالجملة",
    },
    description: {
      fa: "قبل از سفارش کانتینری لاستیک کامیون، تعداد، Mix Pattern، وزن، CBM، MOQ، نوع بسته‌بندی و ظرفیت 40HQ را بررسی کنید.",
      en: "Before placing a container truck tire order, review quantity, mixed patterns, weight, CBM, MOQ, packing and 40HQ loading capacity.",
      ar: "قبل طلب حاوية إطارات شاحنات، راجع الكمية وخلط النقشات والوزن وCBM والحد الأدنى والتعبئة وسعة 40HQ.",
    },
    intro: {
      fa: "تعداد قابل بارگیری فقط به سایز تایر وابسته نیست. Pattern، ابعاد واقعی، روش بسته‌بندی، nesting، محدودیت وزن و سیاست بارگیری تأمین‌کننده روی ظرفیت نهایی اثر می‌گذارند.",
      en: "Container quantity is not determined by tire size alone. Pattern dimensions, packing method, nesting, weight limits and supplier loading practice all affect final capacity.",
      ar: "لا تعتمد كمية الحاوية على مقاس الإطار وحده. تؤثر أبعاد النقشة وطريقة التعبئة والتداخل وحدود الوزن وطريقة تحميل المورد في السعة النهائية.",
    },
    productMode: "bulk",
    sections: [
      {
        heading: {
          fa: "قبل از تأیید سفارش چه اطلاعاتی بگیریم؟",
          en: "What should be confirmed before the order?",
          ar: "ما الذي يجب تأكيده قبل الطلب؟",
        },
        paragraphs: [],
        bullets: [
          {
            fa: "تعداد هر سایز/Pattern در 20ft، 40ft و 40HQ",
            en: "Quantity per size/pattern in 20ft, 40ft and 40HQ",
            ar: "الكمية لكل مقاس/نقشة في 20ft و40ft و40HQ",
          },
          {
            fa: "Net/Gross weight و CBM هر حلقه",
            en: "Net/gross weight and CBM per tire",
            ar: "الوزن الصافي/الإجمالي وCBM لكل إطار",
          },
          {
            fa: "امکان Mix Pattern و حداقل تعداد هر Pattern",
            en: "Mixed-pattern loading and minimum quantity per pattern",
            ar: "إمكانية خلط النقشات والحد الأدنى لكل نقشة",
          },
          {
            fa: "روش بسته‌بندی و بارگیری بدون پالت یا با پالت",
            en: "Packing and pallet/non-pallet loading method",
            ar: "طريقة التعبئة والتحميل مع أو بدون منصات",
          },
        ],
      },
      {
        heading: {
          fa: "از Calculator به‌عنوان برآورد استفاده کنید",
          en: "Use the calculator as an estimate",
          ar: "استخدم الحاسبة كتقدير",
        },
        paragraphs: [
          {
            fa: "Calculator سایت برای برنامه‌ریزی اولیه مفید است، اما عدد نهایی کانتینر باید قبل از پرداخت و بارگیری توسط تأمین‌کننده تأیید شود.",
            en: "The website calculator is useful for initial planning, but the final container quantity should be confirmed by the supplier before payment and loading.",
            ar: "حاسبة الموقع مفيدة للتخطيط الأولي، لكن يجب تأكيد كمية الحاوية النهائية من المورد قبل الدفع والتحميل.",
          },
        ],
      },
    ],
  },
];

export function getCommercialLandingPage(
  slug: string
) {
  return commercialLandingPages.find(
    (page) =>
      page.slug === slug
  );
}
