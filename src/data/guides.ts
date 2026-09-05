export type GuideLocale =
  | "fa"
  | "en"
  | "ar";

type LocalizedText = {
  fa: string;
  en: string;
  ar: string;
};

export type GuideSection = {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
};

export type TireGuide = {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  eyebrow: LocalizedText;
  sections: GuideSection[];
  relatedProductQuery?: string;
};

export const tireGuides: TireGuide[] = [
  {
    slug: "315-80r22-5-truck-tire-guide",

    eyebrow: {
      fa: "راهنمای سایز",
      en: "Size Guide",
      ar: "دليل المقاس",
    },

    title: {
      fa: "راهنمای لاستیک کامیون 315/80R22.5",
      en: "315/80R22.5 Truck Tire Guide",
      ar: "دليل إطار الشاحنة 315/80R22.5",
    },

    description: {
      fa: "معنی سایز 315/80R22.5، نکات مهم مقایسه Variantها و مواردی که خریدار عمده باید قبل از انتخاب بررسی کند.",
      en: "Understand the 315/80R22.5 size code, compare technical variants and review the key points a wholesale buyer should check before selecting a tire.",
      ar: "شرح رمز المقاس 315/80R22.5 وكيفية مقارنة الخيارات الفنية وأهم النقاط التي يجب على المشتري بالجملة مراجعتها قبل الاختيار.",
    },

    relatedProductQuery:
      "size=315%2F80R22.5",

    sections: [
      {
        heading: {
          fa: "315/80R22.5 یعنی چه؟",
          en: "What does 315/80R22.5 mean?",
          ar: "ماذا يعني 315/80R22.5؟",
        },

        paragraphs: [
          {
            fa: "در این نام‌گذاری، 315 عرض اسمی مقطع تایر بر حسب میلی‌متر است، 80 نسبت ارتفاع دیواره به عرض مقطع را نشان می‌دهد، R به ساختار رادیال اشاره دارد و 22.5 قطر اسمی رینگ بر حسب اینچ است.",
            en: "In this size designation, 315 is the nominal section width in millimetres, 80 is the aspect ratio, R indicates radial construction, and 22.5 is the nominal rim diameter in inches.",
            ar: "في هذا الترميز، 315 هو العرض الاسمي للمقطع بالملليمتر، و80 هي نسبة ارتفاع الجدار إلى عرض المقطع، وR تشير إلى البناء الشعاعي، و22.5 هو القطر الاسمي للجنط بالبوصة.",
          },
          {
            fa: "دو تایر با همین سایز می‌توانند از نظر PR، Load Index، Speed Rating، عمق آج، رینگ توصیه‌شده و کاربرد پیشنهادی متفاوت باشند. بنابراین سایز به‌تنهایی برای انتخاب کافی نیست.",
            en: "Two tires with the same size can still differ in PR, load index, speed rating, tread depth, recommended rim and intended application. Size alone is therefore not enough for selection.",
            ar: "قد تختلف إطاران بالمقاس نفسه في PR ومؤشر الحمولة وتصنيف السرعة وعمق النقشة والجنط الموصى به والاستخدام المقترح، لذلك لا يكفي المقاس وحده للاختيار.",
          },
        ],
      },

      {
        heading: {
          fa: "برای خرید عمده چه چیزهایی را مقایسه کنیم؟",
          en: "What should a wholesale buyer compare?",
          ar: "ما الذي يجب أن يقارنه المشتري بالجملة؟",
        },

        paragraphs: [
          {
            fa: "قبل از سفارش، Variant دقیق را با نیاز خودرو و محور تطبیق دهید و مشخصات ثبت‌شده در کاتالوگ رسمی تولیدکننده را مبنا قرار دهید.",
            en: "Before ordering, match the exact variant to the vehicle and axle requirement and use the manufacturer’s official catalogue as the source of truth for technical specifications.",
            ar: "قبل الطلب، طابق الخيار الفني الدقيق مع متطلبات المركبة والمحور واعتمد كتالوج الشركة المصنعة الرسمي كمصدر للمواصفات الفنية.",
          },
        ],

        bullets: [
          {
            fa: "PR، Load Index و Speed Rating",
            en: "PR, load index and speed rating",
            ar: "PR ومؤشر الحمولة وتصنيف السرعة",
          },
          {
            fa: "محور و نوع سرویس: فرمان، محرک، تریلر یا چندموقعیتی",
            en: "Axle and service position: steer, drive, trailer or multi-position",
            ar: "المحور وموضع الخدمة: توجيه أو دفع أو مقطورة أو متعدد المواضع",
          },
          {
            fa: "عمق آج، رینگ توصیه‌شده و ابعاد فنی Variant",
            en: "Tread depth, recommended rim and variant dimensions",
            ar: "عمق النقشة والجنط الموصى به وأبعاد الخيار الفني",
          },
          {
            fa: "کاربرد واقعی: مسافت طولانی، منطقه‌ای یا سرویس ترکیبی",
            en: "Actual use case: long-haul, regional or mixed service",
            ar: "الاستخدام الفعلي: مسافات طويلة أو إقليمي أو خدمة مختلطة",
          },
        ],
      },
    ],
  },

  {
    slug: "steer-drive-trailer-tire-guide",

    eyebrow: {
      fa: "راهنمای محور",
      en: "Axle Guide",
      ar: "دليل المحاور",
    },

    title: {
      fa: "تفاوت لاستیک Steer، Drive و Trailer",
      en: "Steer vs Drive vs Trailer Truck Tires",
      ar: "الفرق بين إطارات Steer وDrive وTrailer",
    },

    description: {
      fa: "راهنمای ساده برای درک نقش تایرهای محور فرمان، محرک، تریلر و مدل‌های چندموقعیتی در انتخاب لاستیک کامیون.",
      en: "A practical overview of steer, drive, trailer and multi-position tire roles for commercial truck tire selection.",
      ar: "نظرة عملية على أدوار إطارات التوجيه والدفع والمقطورة والإطارات متعددة المواضع عند اختيار إطارات الشاحنات.",
    },

    sections: [
      {
        heading: {
          fa: "چرا موقعیت محور مهم است؟",
          en: "Why does axle position matter?",
          ar: "لماذا موضع المحور مهم؟",
        },

        paragraphs: [
          {
            fa: "هر موقعیت روی کامیون وظیفه متفاوتی دارد. تایر محور فرمان روی هدایت و پایداری اثر مستقیم دارد، تایر محور محرک باید نیروی کشش را منتقل کند و تایر تریلر برای بار و حرکت آزاد تریلر انتخاب می‌شود.",
            en: "Each truck position has a different job. Steer tires directly affect steering and directional stability, drive tires transmit traction, and trailer tires are selected for the load-carrying and free-rolling trailer position.",
            ar: "لكل موضع في الشاحنة وظيفة مختلفة. تؤثر إطارات التوجيه مباشرة في التحكم والثبات، وتنقل إطارات الدفع قوة الجر، بينما تختار إطارات المقطورة لموضع التحميل والدحرجة الحرة.",
          },
          {
            fa: "برخی Patternها چندموقعیتی هستند، اما این موضوع باید از مشخصات رسمی همان Pattern تأیید شود. نباید فقط از ظاهر آج درباره موقعیت مناسب تایر نتیجه‌گیری کرد.",
            en: "Some patterns are multi-position, but that should be confirmed from the official specification for that pattern. Tread appearance alone should not be used to decide axle suitability.",
            ar: "بعض النقشات متعددة المواضع، لكن يجب تأكيد ذلك من المواصفات الرسمية للنقشة نفسها، ولا ينبغي الاعتماد على شكل النقشة وحده لتحديد موضع الاستخدام.",
          },
        ],
      },

      {
        heading: {
          fa: "هنگام مقایسه چه چیزی را بررسی کنیم؟",
          en: "What should you verify when comparing tires?",
          ar: "ما الذي يجب التحقق منه عند المقارنة؟",
        },

        bullets: [
          {
            fa: "موقعیت محور توصیه‌شده توسط تولیدکننده",
            en: "Manufacturer-recommended axle position",
            ar: "موضع المحور الموصى به من الشركة المصنعة",
          },
          {
            fa: "نوع مسیر و سرویس واقعی ناوگان",
            en: "Actual route and fleet service type",
            ar: "نوع الطريق وطبيعة تشغيل الأسطول",
          },
          {
            fa: "ظرفیت بار و محدودیت سرعت Variant انتخابی",
            en: "Load and speed limits of the selected variant",
            ar: "حدود الحمولة والسرعة للخيار المحدد",
          },
          {
            fa: "سایز و رینگ سازگار با خودرو",
            en: "Vehicle-compatible size and rim",
            ar: "المقاس والجنط المتوافقان مع المركبة",
          },
        ],

        paragraphs: [],
      },
    ],
  },

  {
    slug: "truck-tire-load-index-speed-rating-pr",

    eyebrow: {
      fa: "مشخصات فنی",
      en: "Technical Guide",
      ar: "دليل فني",
    },

    title: {
      fa: "PR، Load Index و Speed Rating در لاستیک کامیون",
      en: "PR, Load Index and Speed Rating for Truck Tires",
      ar: "PR ومؤشر الحمولة وتصنيف السرعة لإطارات الشاحنات",
    },

    description: {
      fa: "تفاوت PR، شاخص بار و کد سرعت و اینکه چرا برای انتخاب Variant مناسب باید هر سه مشخصه را جداگانه بررسی کرد.",
      en: "Understand the difference between PR, load index and speed rating and why all three should be checked when selecting a truck tire variant.",
      ar: "فهم الفرق بين PR ومؤشر الحمولة وتصنيف السرعة ولماذا يجب مراجعة هذه المواصفات بشكل منفصل عند اختيار إطار الشاحنة.",
    },

    sections: [
      {
        heading: {
          fa: "PR چیست؟",
          en: "What is PR?",
          ar: "ما هو PR؟",
        },

        paragraphs: [
          {
            fa: "PR یا Ply Rating یک طبقه‌بندی فنی است و نباید آن را به‌سادگی برابر با تعداد واقعی لایه‌های تایر دانست. برای انتخاب تجاری، مقدار PR باید همراه با شاخص بار و اطلاعات رسمی سازنده بررسی شود.",
            en: "PR, or Ply Rating, is a technical rating and should not simply be interpreted as the literal number of physical tire plies. For commercial selection, PR should be reviewed together with load index and the manufacturer’s official specification.",
            ar: "PR أو Ply Rating هو تصنيف فني ولا ينبغي اعتباره ببساطة عدد الطبقات الفعلية داخل الإطار. عند الاختيار التجاري يجب مراجعته مع مؤشر الحمولة والمواصفات الرسمية للشركة المصنعة.",
          },
        ],
      },

      {
        heading: {
          fa: "Load Index و Speed Rating چه می‌گویند؟",
          en: "What do load index and speed rating tell you?",
          ar: "ماذا يوضح مؤشر الحمولة وتصنيف السرعة؟",
        },

        paragraphs: [
          {
            fa: "Load Index یک کد استاندارد برای ظرفیت بار تایر در شرایط مشخص است و Speed Rating نیز کد سرعت مجاز طبق استاندارد و مشخصات تایر است. مقدار عددی بار یا سرعت باید از جدول استاندارد مربوطه و اطلاعات تولیدکننده تفسیر شود.",
            en: "Load index is a standardized code associated with tire load capacity under specified conditions, while speed rating is the corresponding speed-category code. The actual load or speed value should be interpreted using the relevant standard table and manufacturer information.",
            ar: "مؤشر الحمولة هو رمز معياري يرتبط بقدرة الإطار على حمل الوزن في ظروف محددة، بينما تصنيف السرعة هو رمز فئة السرعة. يجب تفسير القيم الفعلية بالرجوع إلى الجداول المعيارية ومعلومات الشركة المصنعة.",
          },
          {
            fa: "در سفارش عمده، تطابق این کدها با مشخصات خودرو و نیاز عملیاتی مهم‌تر از مقایسه یک عدد به‌صورت جداگانه است.",
            en: "For wholesale purchasing, matching these codes to the vehicle specification and operating requirement is more important than comparing one number in isolation.",
            ar: "في الشراء بالجملة، تعد مطابقة هذه الرموز مع مواصفات المركبة ومتطلبات التشغيل أهم من مقارنة رقم منفرد بمعزل عن بقية المواصفات.",
          },
        ],
      },
    ],
  },

  {
    slug: "long-haul-regional-mixed-service-truck-tires",

    eyebrow: {
      fa: "راهنمای کاربرد",
      en: "Application Guide",
      ar: "دليل الاستخدام",
    },

    title: {
      fa: "انتخاب لاستیک کامیون برای Long-Haul، Regional و Mixed Service",
      en: "Choosing Truck Tires for Long-Haul, Regional and Mixed Service",
      ar: "اختيار إطارات الشاحنات للمسافات الطويلة والإقليمية والخدمة المختلطة",
    },

    description: {
      fa: "چطور قبل از سفارش عمده، نوع سرویس واقعی ناوگان را مشخص کنیم و Pattern مناسب‌تری برای مسیرهای طولانی، منطقه‌ای یا ترکیبی انتخاب کنیم.",
      en: "How to define the fleet’s real operating service before a wholesale order and compare tire patterns for long-haul, regional or mixed use.",
      ar: "كيفية تحديد نمط تشغيل الأسطول قبل الطلب بالجملة ومقارنة النقشات المناسبة للمسافات الطويلة أو الاستخدام الإقليمي أو المختلط.",
    },

    sections: [
      {
        heading: {
          fa: "اول مسیر واقعی را تعریف کنید",
          en: "Start with the real operating route",
          ar: "ابدأ بتحديد مسار التشغيل الفعلي",
        },

        paragraphs: [
          {
            fa: "عبارت‌هایی مثل Long-Haul یا Regional فقط نام بازاریابی نیستند؛ انتخاب مناسب باید با نوع جاده، طول مسیر، تعداد توقف‌ها، بار، سرعت عملیاتی و موقعیت محور هماهنگ باشد.",
            en: "Labels such as long-haul or regional should be tied to the real operating environment. Selection should consider road type, trip length, stop frequency, load, operating speed and axle position.",
            ar: "يجب ربط تسميات مثل المسافات الطويلة أو الإقليمية ببيئة التشغيل الحقيقية، مع مراعاة نوع الطريق وطول الرحلة وعدد التوقفات والحمولة وسرعة التشغيل وموضع المحور.",
          },
        ],
      },

      {
        heading: {
          fa: "از نام Pattern به‌تنهایی تصمیم نگیرید",
          en: "Do not choose from the pattern name alone",
          ar: "لا تعتمد على اسم النقشة وحده",
        },

        paragraphs: [
          {
            fa: "دو Pattern از دو برند مختلف ممکن است کاربردهای ظاهراً مشابهی داشته باشند اما مشخصات فنی متفاوتی ارائه کنند. همیشه Variant، محور توصیه‌شده و اطلاعات رسمی کاتالوگ را کنار شرایط واقعی ناوگان بررسی کنید.",
            en: "Two patterns from different brands may target similar applications yet have different technical specifications. Always compare the exact variant, recommended axle position and official catalogue information against the fleet’s real requirements.",
            ar: "قد تستهدف نقشتان من علامتين تجاريتين استخداماً متشابهاً لكن بمواصفات فنية مختلفة، لذلك يجب مقارنة الخيار الدقيق وموضع المحور الموصى به وبيانات الكتالوج الرسمي مع متطلبات الأسطول الفعلية.",
          },
        ],
      },
    ],
  },

  {
    slug: "truck-tire-container-planning-guide",

    eyebrow: {
      fa: "راهنمای لجستیک",
      en: "Logistics Guide",
      ar: "دليل لوجستي",
    },

    title: {
      fa: "راهنمای برنامه‌ریزی کانتینر برای سفارش لاستیک کامیون",
      en: "Truck Tire Container Planning Guide",
      ar: "دليل تخطيط الحاويات لطلبات إطارات الشاحنات",
    },

    description: {
      fa: "برای سفارش عمده لاستیک، چرا ظرفیت کانتینر باید بر اساس سایز، نوع کانتینر و ترکیب واقعی سفارش محاسبه شود و چه اطلاعاتی قبل از رزرو حمل لازم است.",
      en: "Why truck tire container capacity should be planned using actual tire size, container type and order mix, and what information should be confirmed before freight booking.",
      ar: "لماذا يجب تخطيط سعة حاوية إطارات الشاحنات وفق المقاس الفعلي ونوع الحاوية وتشكيلة الطلب وما المعلومات التي يجب تأكيدها قبل حجز الشحن.",
    },

    sections: [
      {
        heading: {
          fa: "ظرفیت کانتینر یک عدد ثابت برای همه تایرها نیست",
          en: "Container capacity is not one fixed number for every tire",
          ar: "سعة الحاوية ليست رقماً ثابتاً لكل الإطارات",
        },

        paragraphs: [
          {
            fa: "تعداد قابل بارگیری به ابعاد تایر، روش چیدمان، محدودیت‌های عملی حمل و ترکیب سایزهای سفارش بستگی دارد. بنابراین ظرفیت یک سایز را نباید بدون بررسی به سایز یا Pattern دیگری تعمیم داد.",
            en: "The number of tires that can be loaded depends on tire dimensions, loading method, practical freight constraints and the size mix in the order. A capacity figure for one size should not automatically be applied to another size or pattern.",
            ar: "يعتمد عدد الإطارات التي يمكن تحميلها على أبعاد الإطار وطريقة الرص وقيود الشحن العملية وتشكيلة المقاسات في الطلب، لذلك لا ينبغي تعميم سعة مقاس واحد على مقاس أو نقشة أخرى.",
          },
        ],
      },

      {
        heading: {
          fa: "قبل از رزرو حمل چه چیزی تأیید شود؟",
          en: "What should be confirmed before freight booking?",
          ar: "ما الذي يجب تأكيده قبل حجز الشحن؟",
        },

        bullets: [
          {
            fa: "نوع کانتینر و ظرفیت اعلام‌شده برای سایز واقعی سفارش",
            en: "Container type and stated capacity for the actual ordered size",
            ar: "نوع الحاوية والسعة المعلنة للمقاس الفعلي المطلوب",
          },
          {
            fa: "امکان ترکیب چند سایز یا Pattern در یک کانتینر",
            en: "Whether multiple sizes or patterns can be mixed in one container",
            ar: "إمكانية خلط عدة مقاسات أو نقشات في حاوية واحدة",
          },
          {
            fa: "وزن خالص، وزن ناخالص و محدودیت‌های حمل",
            en: "Net weight, gross weight and freight limitations",
            ar: "الوزن الصافي والإجمالي وقيود الشحن",
          },
          {
            fa: "روش بسته‌بندی و چیدمان مورد استفاده تأمین‌کننده",
            en: "Supplier packing and loading method",
            ar: "طريقة التعبئة والتحميل لدى المورد",
          },
        ],

        paragraphs: [],
      },
    ],
  },
];

export function getGuideBySlug(
  slug: string
) {
  return tireGuides.find(
    (guide) =>
      guide.slug === slug
  );
}
