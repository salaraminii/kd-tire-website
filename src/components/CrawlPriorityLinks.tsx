import Link from "next/link";

type Locale =
  | "fa"
  | "en"
  | "ar";

type Context =
  | "home"
  | "products"
  | "wholesale";

const content = {
  fa: {
    eyebrow:
      "مسیرهای مهم برای خریداران",
    title:
      "سریع‌تر به صفحه مناسب برسید",
    text:
      "این مسیرها مهم‌ترین صفحات خرید، مشخصات فنی و سفارش عمده را به هم متصل می‌کنند.",
    links: {
      products: {
        title:
          "کاتالوگ لاستیک کامیون",
        text:
          "مدل‌ها، سایزها و کاربردها را بررسی کنید.",
      },
      wholesale: {
        title:
          "خرید عمده و تأمین B2B",
        text:
          "فرآیند سفارش عمده، RFQ و اطلاعات مورد نیاز خرید.",
      },
      size315: {
        title:
          "لاستیک 315/80R22.5",
        text:
          "صفحه تخصصی یکی از سایزهای اصلی کامیون.",
      },
      axle: {
        title:
          "انتخاب لاستیک بر اساس محور",
        text:
          "مسیر انتخاب برای Steer، Drive و Trailer.",
      },
      longHaul: {
        title:
          "Long-haul، Regional و Mixed Service",
        text:
          "راهنمای انتخاب براساس نوع سرویس و مسیر.",
      },
      bulk: {
        title:
          "سفارش کانتینری و عمده",
        text:
          "اطلاعات لازم برای سفارش حجمی و برنامه‌ریزی کانتینر.",
      },
      guides: {
        title:
          "راهنماهای فنی خرید",
        text:
          "راهنماهای سایز، محور و مشخصات پیش از RFQ.",
      },
    },
  },

  en: {
    eyebrow:
      "HIGH-PRIORITY BUYER PATHS",
    title:
      "Reach the right buying page faster",
    text:
      "These crawlable paths connect the catalogue, technical guidance and high-intent wholesale pages.",
    links: {
      products: {
        title:
          "Truck tire catalogue",
        text:
          "Review models, sizes and service applications.",
      },
      wholesale: {
        title:
          "Wholesale & B2B supply",
        text:
          "Wholesale workflow, RFQ preparation and purchasing information.",
      },
      size315: {
        title:
          "315/80R22.5 truck tires",
        text:
          "Focused buying page for a core commercial truck tire size.",
      },
      axle: {
        title:
          "Truck tires by axle",
        text:
          "Navigate steer, drive and trailer tire requirements.",
      },
      longHaul: {
        title:
          "Long-haul, regional & mixed service",
        text:
          "Compare tire selection by operating application.",
      },
      bulk: {
        title:
          "Bulk & container orders",
        text:
          "Plan volume orders and container purchasing requirements.",
      },
      guides: {
        title:
          "Technical buying guides",
        text:
          "Use size, axle and specification guides before an RFQ.",
      },
    },
  },

  ar: {
    eyebrow:
      "مسارات مهمة للمشترين",
    title:
      "انتقل بسرعة إلى صفحة الشراء المناسبة",
    text:
      "تربط هذه المسارات بين الكتالوج والإرشادات الفنية وصفحات الشراء بالجملة ذات النية العالية.",
    links: {
      products: {
        title:
          "كتالوج إطارات الشاحنات",
        text:
          "راجع الموديلات والمقاسات وتطبيقات الخدمة.",
      },
      wholesale: {
        title:
          "التوريد بالجملة وB2B",
        text:
          "معلومات طلبات الجملة وRFQ ومتطلبات الشراء.",
      },
      size315: {
        title:
          "إطارات 315/80R22.5",
        text:
          "صفحة شراء متخصصة لمقاس تجاري مهم للشاحنات.",
      },
      axle: {
        title:
          "إطارات الشاحنات حسب المحور",
        text:
          "انتقل بين متطلبات steer وdrive وtrailer.",
      },
      longHaul: {
        title:
          "المسافات الطويلة والإقليمية والخدمة المختلطة",
        text:
          "قارن الاختيار حسب تطبيق التشغيل.",
      },
      bulk: {
        title:
          "الطلبات الكبيرة والحاويات",
        text:
          "خطط لطلبات الحجم الكبير ومتطلبات الحاويات.",
      },
      guides: {
        title:
          "أدلة الشراء الفنية",
        text:
          "استخدم أدلة المقاس والمحور والمواصفات قبل RFQ.",
      },
    },
  },
} as const;

const routes = {
  products:
    "/products",
  wholesale:
    "/wholesale",
  size315:
    "/solutions/315-80r22-5-truck-tires",
  axle:
    "/solutions/truck-tires-by-axle",
  longHaul:
    "/solutions/long-haul-regional-mixed-service",
  bulk:
    "/solutions/bulk-container-truck-tire-orders",
  guides:
    "/guides",
} as const;

const contextKeys = {
  home: [
    "products",
    "wholesale",
    "size315",
    "guides",
  ],
  products: [
    "size315",
    "axle",
    "wholesale",
    "guides",
  ],
  wholesale: [
    "products",
    "bulk",
    "longHaul",
    "size315",
  ],
} as const;

export default function CrawlPriorityLinks({
  locale,
  context,
}: {
  locale: Locale;
  context: Context;
}) {
  const t =
    content[locale];

  const keys =
    contextKeys[context];

  return (
    <section
      className="border-t border-black/5 bg-white py-7 md:py-9"
      aria-labelledby={`priority-links-${context}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        <div className="max-w-3xl">
          <p className="text-[10px] font-black tracking-[0.14em] text-[#14757A]">
            {t.eyebrow}
          </p>

          <h2
            id={`priority-links-${context}`}
            className="mt-1 text-xl font-black text-[#0E1B2A] md:text-2xl"
          >
            {t.title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#52606D]">
            {t.text}
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {keys.map(
            (key) => {
              const item =
                t.links[key];

              return (
                <Link
                  key={key}
                  href={`/${locale}${routes[key]}`}
                  className="group rounded-2xl border border-black/7 bg-[#F7F4EE] p-4 transition hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:bg-white"
                >
                  <h3 className="text-sm font-black leading-6 text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-[#52606D]">
                    {item.text}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-3 inline-flex text-sm font-black text-[#F28C28]"
                  >
                    →
                  </span>
                </Link>
              );
            }
          )}
        </div>

      </div>
    </section>
  );
}
