import type {Metadata} from "next";
import {SITE_CONFIG} from "@/config/site";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Locale = "fa" | "en" | "ar";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

function getLocale(locale: string): Locale {
  if (locale === "en" || locale === "ar") {
    return locale;
  }

  return "fa";
}

const content = {
  fa: {
    title: "درباره RAHVAR TIRE",
    eyebrow: "تأمین حرفه‌ای لاستیک کامیون",
    intro:
      "RAHVAR TIRE با تمرکز بر بازار B2B، تأمین و فروش عمده لاستیک کامیون را برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌های تجاری دنبال می‌کند.",

    missionTitle: "ماموریت ما",

    mission:
      "هدف ما ایجاد یک مسیر ساده، شفاف و قابل اعتماد برای تأمین لاستیک کامیون است؛ از بررسی محصول و مشخصات فنی تا مذاکره، کنترل کالا و هماهنگی حمل.",

    approachTitle:
      "رویکرد ما",

    approach:
      "ما روی همکاری بلندمدت، انتخاب محصولات مناسب، بررسی اطلاعات فنی و ایجاد شرایط مناسب برای سفارش‌های عمده تمرکز می‌کنیم.",

    valuesTitle:
      "اصول همکاری",

    values: [
      "شفافیت در اطلاعات و شرایط سفارش",
      "بررسی مشخصات محصول پیش از خرید",
      "تمرکز بر مشتریان تجاری و سفارش‌های عمده",
      "پشتیبانی در فرآیند تأمین و حمل",
    ],

    cta: "شروع همکاری",

    credibilityTitle:
      "قبل از نهایی‌شدن سفارش چه چیزی بررسی می‌شود؟",

    credibilityItems: [
      "سایز، Pattern و Variant موردنظر",
      "مشخصات فنی ثبت‌شده و مدارک مرتبط",
      "تعداد، MOQ و شرایط تجاری",
      "برنامه حمل و اطلاعات مقصد",
    ],
  },

  en: {
    title: "About RAHVAR TIRE",
    eyebrow: "Professional Truck Tire Supply",

    intro:
      "RAHVAR TIRE focuses on B2B wholesale truck tire supply for distributors, transport companies and commercial fleets.",

    missionTitle: "Our Mission",

    mission:
      "Our goal is to create a simple, transparent and reliable sourcing process, from product and technical specification review to negotiation, inspection and logistics coordination.",

    approachTitle: "Our Approach",

    approach:
      "We focus on long-term business relationships, suitable product selection, technical review and commercial conditions for wholesale orders.",

    valuesTitle: "How We Work",

    values: [
      "Transparent product and order information",
      "Technical specification review before purchase",
      "Focus on commercial and wholesale customers",
      "Support throughout sourcing and logistics",
    ],

    cta: "Start a Partnership",

    credibilityTitle:
      "What is reviewed before an order is finalized?",

    credibilityItems: [
      "Requested size, pattern and variant",
      "Recorded technical specifications and supporting documents",
      "Quantity, MOQ and commercial terms",
      "Shipping plan and destination information",
    ],
  },

  ar: {
    title: "عن RAHVAR TIRE",
    eyebrow: "توريد احترافي لإطارات الشاحنات",

    intro:
      "تركز RAHVAR TIRE على توريد إطارات الشاحنات بالجملة للموزعين وشركات النقل والأساطيل التجارية.",

    missionTitle: "مهمتنا",

    mission:
      "هدفنا هو توفير عملية توريد بسيطة وشفافة وموثوقة، من مراجعة المنتج والمواصفات الفنية إلى التفاوض والفحص وتنسيق الخدمات اللوجستية.",

    approachTitle: "نهجنا",

    approach:
      "نركز على التعاون طويل الأمد واختيار المنتجات المناسبة ومراجعة المواصفات الفنية وتوفير شروط مناسبة للطلبات التجارية.",

    valuesTitle: "مبادئ العمل",

    values: [
      "الشفافية في معلومات المنتج والطلب",
      "مراجعة المواصفات الفنية قبل الشراء",
      "التركيز على العملاء التجاريين وطلبات الجملة",
      "دعم عملية التوريد والخدمات اللوجستية",
    ],

    cta: "ابدأ التعاون",

    credibilityTitle:
      "ما الذي تتم مراجعته قبل تأكيد الطلب؟",

    credibilityItems: [
      "المقاس والنقشة والخيار المطلوب",
      "المواصفات الفنية المسجلة والوثائق المرتبطة",
      "الكمية والحد الأدنى والشروط التجارية",
      "خطة الشحن ومعلومات الوجهة",
    ],
  },
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {locale} = await params;

  const currentLocale = getLocale(locale);

  const t = content[currentLocale];

  const title =
    currentLocale === "fa"
      ? "درباره RAHVAR TIRE | تأمین عمده لاستیک کامیون"
      : currentLocale === "ar"
        ? "عن RAHVAR TIRE | توريد إطارات الشاحنات"
        : "About RAHVAR TIRE | Wholesale Truck Tire Supply";

  return {
    title: {
      absolute: title,
    },

    description: t.intro,

    alternates: {
      canonical: `/${currentLocale}/about`,

      languages: {
        fa: "/fa/about",
        en: "/en/about",
        ar: "/ar/about",
        "x-default": "/en/about",
      },
    },

    openGraph: {
      type: "website",
      siteName: "RAHVAR TIRE",
      title: title,
      description: t.intro,
      url: `/${currentLocale}/about`,
      locale:
        currentLocale === "fa"
          ? "fa_IR"
          : currentLocale === "ar"
            ? "ar"
            : "en_US",
      alternateLocale:
        currentLocale === "fa"
          ? ["en_US", "ar"]
          : currentLocale === "ar"
            ? ["fa_IR", "en_US"]
            : ["fa_IR", "ar"],
      images: [
        {
          url: "/images/hero/rahvar-merged-hero.png",
          width: 1200,
          height: 630,
          alt: "RAHVAR TIRE wholesale truck tire supply",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: title,
      description: t.intro,
      images: ["/images/hero/rahvar-merged-hero.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

  };
}

export default async function AboutPage({
  params,
}: Props) {
  const {locale} = await params;

  const currentLocale = getLocale(locale);

  const t = content[currentLocale];

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">
      <Header />

      <section className="relative overflow-hidden bg-[#0E1B2A] pb-10 pt-24 text-white md:pb-12 md:pt-28">
        <div className="absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-[#14757A]/20 blur-[120px]" />
        <div className="absolute -bottom-56 left-0 h-[420px] w-[420px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">

            <div>
              <p className="text-sm font-black tracking-[0.15em] text-[#F28C28]">
                {t.eyebrow}
              </p>

              <h1 className="mt-2 max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                {t.title}
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/70 md:text-[15px]">
                {t.intro}
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-black tracking-[0.18em] text-[#F28C28]">
                RAHVAR TIRE
              </p>

              <div className="mt-4 space-y-3 text-sm leading-7 text-white/75">
                {t.values.slice(0, 2).map((value) => (
                  <div
                    key={value}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                  >
                    {value}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">

          <article className="rounded-[20px] border border-black/5 bg-white p-5 shadow-sm md:p-6">
            <p className="text-sm font-black text-[#14757A]">
              01
            </p>

            <h2 className="mt-2 text-2xl font-black">
              {t.missionTitle}
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#52606D] md:text-[15px]">
              {t.mission}
            </p>
          </article>

          <article className="rounded-[28px] bg-white p-7 shadow-sm md:p-8">
            <p className="text-sm font-black text-[#14757A]">
              02
            </p>

            <h2 className="mt-3 text-[28px] font-black">
              {t.approachTitle}
            </h2>

            <p className="mt-4 text-base leading-7 text-[#52606D] md:text-lg md:leading-8">
              {t.approach}
            </p>
          </article>

        </div>
      </section>

      <section className="bg-[#12304A] py-10 text-white md:py-12">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-black text-[#F28C28]">
            RAHVAR TIRE
          </p>
            {currentLocale === "fa" && (
              <p className="mt-2 text-xs font-bold text-white/55">
                RAHVAR TIRE · {SITE_CONFIG.brandNameFa}
              </p>
            )}

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            {t.valuesTitle}
          </h2>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {t.values.map((value, index) => (
              <div
                key={value}
                className="rounded-[18px] border border-white/10 bg-white/5 p-4.5"
              >
                <p className="text-sm font-black text-[#F28C28]">
                  0{index + 1}
                </p>

                <p className="mt-2 text-sm font-bold leading-7 md:text-[15px]">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <Link
            href={`/${currentLocale}/contact`}
            className="mt-6 inline-flex min-h-[46px] items-center rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-black text-[#0E1B2A]"
          >
            {t.cta}
          </Link>

        </div>
      </section>

      <section className="border-t border-black/5 bg-white py-7 md:py-8">
        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-2xl border border-black/6 bg-[#F7F4EE] p-5 md:p-6">
            <h2 className="text-xl font-black text-[#0E1B2A] md:text-2xl">
              {t.credibilityTitle}
            </h2>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.credibilityItems.map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-white px-3.5 py-3 text-[12px] font-bold leading-5 text-[#334155]"
                  >
                    <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14757A]/10 text-[10px] font-black text-[#14757A]">
                      ✓
                    </span>

                    <span>
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

        </div>
      </section>

      <Footer locale={currentLocale} />
    </main>
  );
}