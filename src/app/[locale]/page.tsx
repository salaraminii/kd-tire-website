import type {
  Metadata,
} from "next";

import Image from "next/image";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeProductSearch from "@/components/HomeProductSearch";

import {
  SITE_CONFIG,
} from "@/config/site";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

import {
  tireGuides,
} from "@/data/guides";

import {
  getTranslations,
} from "next-intl/server";

const sizes = [
  "315/80R22.5",
  "385/65R22.5",
  "295/80R22.5",
  "12R22.5",
  "13R22.5",
];

const homeCopy = {
  fa: {
    categoryEyebrow:
      "انتخاب بر اساس کاربرد",
    categoryTitle:
      "مسیر سریع برای پیدا کردن لاستیک مناسب",
    featuredEyebrow:
      "منتخب کاتالوگ",
    featuredTitle:
      "مدل‌های قابل بررسی",
    allProducts:
      "مشاهده کاتالوگ کامل",
    b2bEyebrow:
      "تأمین عمده حرفه‌ای",
    b2bTitle:
      "خرید فنی، شفاف و مناسب سفارش تجاری",
    b2bDescription:
      "از مقایسه Variant تا برنامه‌ریزی سفارش عمده؛ اطلاعات فنی و مسیر استعلام در یک تجربه ساده و مستقیم.",
    wholesale:
      "فرآیند فروش عمده",
    calculator:
      "محاسبه کانتینر",
    guides:
      "راهنماهای خرید",
    guideEyebrow:
      "مرکز دانش",
    guideTitle:
      "راهنماهای کاربردی قبل از سفارش",
    read:
      "مطالعه",
    finalTitle:
      "برای استعلام عمده آماده‌اید؟",
    finalText:
      "مدل و Variant موردنظر را انتخاب کنید و درخواست قیمت خود را مستقیم ارسال کنید.",
    quote:
      "درخواست قیمت",
    contact:
      "تماس با ما",
  },

  en: {
    categoryEyebrow:
      "Shop by Application",
    categoryTitle:
      "A faster route to the right truck tire",
    featuredEyebrow:
      "Catalogue Selection",
    featuredTitle:
      "Patterns Worth Reviewing",
    allProducts:
      "View Full Catalogue",
    b2bEyebrow:
      "Professional B2B Supply",
    b2bTitle:
      "Technical, transparent and built for wholesale buying",
    b2bDescription:
      "From exact variant comparison to wholesale order planning, keep technical information and RFQ actions in one direct workflow.",
    wholesale:
      "Wholesale Process",
    calculator:
      "Container Calculator",
    guides:
      "Buying Guides",
    guideEyebrow:
      "Knowledge Center",
    guideTitle:
      "Useful guides before you order",
    read:
      "Read",
    finalTitle:
      "Ready for a wholesale quote?",
    finalText:
      "Choose the exact model and variant, then send your price request directly.",
    quote:
      "Request Quote",
    contact:
      "Contact Us",
  },

  ar: {
    categoryEyebrow:
      "اختيار حسب الاستخدام",
    categoryTitle:
      "طريق أسرع للوصول إلى إطار الشاحنة المناسب",
    featuredEyebrow:
      "مختارات الكتالوج",
    featuredTitle:
      "نماذج تستحق المراجعة",
    allProducts:
      "عرض الكتالوج الكامل",
    b2bEyebrow:
      "توريد احترافي بالجملة",
    b2bTitle:
      "شراء فني وواضح ومناسب للطلبات التجارية",
    b2bDescription:
      "من مقارنة الخيار الفني الدقيق إلى تخطيط الطلب بالجملة، اجمع المعلومات الفنية وطلب السعر في مسار مباشر.",
    wholesale:
      "عملية البيع بالجملة",
    calculator:
      "حاسبة الحاوية",
    guides:
      "أدلة الشراء",
    guideEyebrow:
      "مركز المعرفة",
    guideTitle:
      "أدلة مفيدة قبل الطلب",
    read:
      "قراءة",
    finalTitle:
      "هل أنت مستعد لطلب سعر بالجملة؟",
    finalText:
      "اختر الموديل والخيار الفني الدقيق ثم أرسل طلب السعر مباشرة.",
    quote:
      "طلب سعر",
    contact:
      "اتصل بنا",
  },
} as const;

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}): Promise<Metadata> {
  const {
    locale,
  } = await params;

  const currentLocale: TireLocale =
    locale === "en" ||
    locale === "ar"
      ? locale
      : "fa";

  const metadata = {
    fa: {
      title:
        `${SITE_CONFIG.brandNameFa} | ${SITE_CONFIG.brandName} | فروش عمده و تأمین لاستیک کامیون`,
      description:
        "کاتالوگ و تأمین عمده لاستیک کامیون برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌های تجاری؛ جستجو بر اساس سایز و مدل، بررسی مشخصات فنی و ارسال درخواست قیمت.",
      locale:
        "fa_IR",
    },

    en: {
      title:
        `${SITE_CONFIG.brandName} | Wholesale Truck Tire Supplier`,
      description:
        "Wholesale truck tire catalogue and B2B sourcing for distributors, transport companies and commercial fleets. Search by size or model, compare technical variants and request a quote.",
      locale:
        "en_US",
    },

    ar: {
      title:
        `${SITE_CONFIG.brandName} | توريد إطارات الشاحنات بالجملة`,
      description:
        "كتالوج وتوريد إطارات الشاحنات بالجملة للموزعين وشركات النقل والأساطيل التجارية مع البحث بالمقاس أو الموديل ومقارنة المواصفات وطلب عرض سعر.",
      locale:
        "ar",
    },
  } as const;

  const seo =
    metadata[
      currentLocale
    ];

  return {
    title: {
      absolute:
        seo.title,
    },

    description:
      seo.description,

    alternates: {
      canonical:
        `/${currentLocale}`,

      languages: {
        fa:
          "/fa",
        en:
          "/en",
        ar:
          "/ar",
        "x-default":
          "/en",
      },
    },

    openGraph: {
      type:
        "website",
      siteName:
        SITE_CONFIG.brandName,
      title:
        seo.title,
      description:
        seo.description,
      url:
        `/${currentLocale}`,
      locale:
        seo.locale,
      images: [
        {
          url:
            "/images/hero/kd-tire-hero-bright.png",
          width:
            1200,
          height:
            630,
          alt:
            `${SITE_CONFIG.brandName} wholesale truck tire supply`,
        },
      ],
    },

    twitter: {
      card:
        "summary_large_image",
      title:
        seo.title,
      description:
        seo.description,
      images: [
        "/images/hero/kd-tire-hero-bright.png",
      ],
    },

    robots: {
      index:
        true,
      follow:
        true,
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}) {
  const {
    locale,
  } = await params;

  const currentLocale: TireLocale =
    locale === "en" ||
    locale === "ar"
      ? locale
      : "fa";

  const t =
    await getTranslations({
      locale:
        currentLocale,
    });

  const c =
    homeCopy[
      currentLocale
    ];

  const categories = [
    {
      title:
        t("steer"),
      code:
        "STEER",
      href:
        `/${currentLocale}/products?axle=MULTI_POSITION&application=LONG_HAUL_HIGH_SPEED`,
      image:
        "/images/tires/copartner/cp963.jpg",
      imageAlt:
        "Steer and multi-position truck tire",
    },
    {
      title:
        t("drive"),
      code:
        "DRIVE",
      href:
        `/${currentLocale}/products?axle=DRIVE`,
      image:
        "/images/tires/copartner/cp157a.jpg",
      imageAlt:
        "Drive axle truck tire",
    },
    {
      title:
        t("trailer"),
      code:
        "TRAILER",
      href:
        `/${currentLocale}/products?axle=TRAILER`,
      image:
        "/images/tires/copartner/cp586.jpg",
      imageAlt:
        "Trailer truck tire",
    },
    {
      title:
        t("offroad"),
      code:
        "ON / OFF ROAD",
      href:
        `/${currentLocale}/products?application=MINING_BUILDING`,
      image:
        "/images/tires/copartner/cp776.jpg",
      imageAlt:
        "On and off road truck tire",
    },
  ];

  const featuredPatterns =
    tirePatterns.slice(
      0,
      3
    );

  const searchPatterns =
    tirePatterns.map(
      (pattern) => ({
        slug:
          pattern.slug,
        brand:
          pattern.brand,
        model:
          pattern.model,
        sizes:
          pattern.sizes,
      })
    );

  const advantages = [
    {
      number:
        "01",
      title:
        t("adv1"),
      text:
        t("adv1Text"),
    },
    {
      number:
        "02",
      title:
        t("adv2"),
      text:
        t("adv2Text"),
    },
    {
      number:
        "03",
      title:
        t("adv3"),
      text:
        t("adv3Text"),
    },
    {
      number:
        "04",
      title:
        t("adv4"),
      text:
        t("adv4Text"),
    },
  ];

  const siteUrl =
    getSiteUrl();

  const organizationSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "Organization",
    "@id":
      `${siteUrl}/#organization`,
    name:
      SITE_CONFIG.brandName,
    alternateName: [
      SITE_CONFIG.brandNameFa,
      "RAHVAR TIRE",
    ],
    url:
      siteUrl,
    description:
      t(
        "heroDescription"
      ),
  };

  const websiteSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "WebSite",
    "@id":
      `${siteUrl}/#website`,
    name:
      SITE_CONFIG.brandName,
    alternateName: [
      SITE_CONFIG.brandNameFa,
      "RAHVAR TIRE",
    ],
    url:
      siteUrl,
    publisher: {
      "@id":
        `${siteUrl}/#organization`,
    },
    inLanguage: [
      "fa-IR",
      "en",
      "ar",
    ],
  };

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              organizationSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              websiteSchema
            ),
        }}
      />

      <Header />

      {/* HERO — shorter and cleaner */}
      <section className="bg-[#071421] pt-[66px] text-white sm:pt-[74px]">

        <div className="relative min-h-[410px] overflow-hidden md:min-h-[455px]">

          <Image
            src="/images/hero/kd-tire-hero-bright.png"
            alt={`${SITE_CONFIG.brandName} wholesale truck tire supply`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[left_center]"
          />

          <div className="absolute inset-0 bg-[#071421]/38 md:bg-gradient-to-l md:from-[#071421]/98 md:via-[#071421]/78 md:to-transparent" />

          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071421]/45 to-transparent" />

          <div className="relative z-10 mx-auto flex min-h-[410px] max-w-7xl items-center px-5 py-7 sm:px-6 md:min-h-[455px]">

            <div
              className={`w-full max-w-[650px] ${
                currentLocale ===
                "en"
                  ? "ml-auto text-left"
                  : "ml-auto text-right"
              }`}
            >

              <p className="text-xs font-black tracking-[0.08em] text-[#F28C28]">
                {t(
                  "heroEyebrow"
                )}
              </p>

              {currentLocale ===
                "fa" && (
                <p className="mt-1.5 text-[10px] font-bold tracking-[0.05em] text-white/50">
                  RAHVAR TIRE ·{" "}
                  {
                    SITE_CONFIG.brandNameFa
                  }
                </p>
              )}

              <h1 className="mt-2.5 text-[34px] font-black leading-[1.12] text-white min-[390px]:text-[38px] sm:text-[46px] md:text-[52px]">
                {t(
                  "heroTitle1"
                )}
                <br />
                {t(
                  "heroTitle2"
                )}
              </h1>

              <p className="mt-3.5 max-w-[560px] text-[13px] leading-6 text-white/72 sm:text-[14px] sm:leading-7">
                {t(
                  "heroDescription"
                )}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">

                <Link
                  href={`/${currentLocale}/quote`}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#F28C28] px-5 text-sm font-black text-[#0E1B2A] shadow-[0_12px_30px_rgba(242,140,40,0.20)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
                >
                  {c.quote}
                </Link>

                <Link
                  href={`/${currentLocale}/products`}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 text-sm font-black text-white backdrop-blur-sm transition hover:bg-white/10"
                  style={{
                    color:
                      "#ffffff",
                    WebkitTextFillColor:
                      "#ffffff",
                  }}
                >
                  {t(
                    "viewProducts"
                  )}
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SEARCH + QUICK SIZE — replaces the old standalone sizes block */}
      <section className="relative z-20 -mt-6">

        <div className="mx-auto max-w-5xl px-5 sm:px-6">

          <HomeProductSearch
            locale={
              currentLocale
            }
            patterns={
              searchPatterns
            }
            quickSizes={
              sizes
            }
          />

        </div>

      </section>

      {/* COMPACT APPLICATION DISCOVERY */}
      <section className="py-8 md:py-10">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <p className="text-[10px] font-black tracking-[0.1em] text-[#14757A]">
                {
                  c.categoryEyebrow
                }
              </p>

              <h2 className="mt-1.5 text-2xl font-black md:text-3xl">
                {
                  c.categoryTitle
                }
              </h2>

            </div>

            <Link
              href={`/${currentLocale}/products`}
              className="text-xs font-black text-[#14757A]"
            >
              {
                c.allProducts
              }{" "}
              →
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

            {categories.map(
              (
                category
              ) => (
                <Link
                  key={
                    category.code
                  }
                  href={
                    category.href
                  }
                  className="group relative min-h-[118px] overflow-hidden rounded-[16px] border border-black/5 bg-[#102130] shadow-[0_8px_24px_rgba(14,27,42,0.06)]"
                >

                  <Image
                    src={
                      category.image
                    }
                    alt={
                      category.imageAlt
                    }
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain object-left p-2 opacity-82 transition duration-300 group-hover:scale-[1.035] group-hover:opacity-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-l from-[#0E1B2A]/95 via-[#0E1B2A]/72 to-transparent" />

                  <div className="absolute inset-y-0 end-0 flex w-[62%] flex-col justify-center p-3.5 text-end text-white">

                    <span className="text-[9px] font-black tracking-[0.12em] text-[#F28C28]">
                      {
                        category.code
                      }
                    </span>

                    <strong className="mt-1 text-sm font-black sm:text-base">
                      {
                        category.title
                      }
                    </strong>

                  </div>

                </Link>
              )
            )}

          </div>

        </div>

      </section>

      {/* FEATURED — only 3 compact cards */}
      <section className="bg-white py-8 md:py-10">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <div className="mb-4 flex items-end justify-between gap-4">

            <div>

              <p className="text-[10px] font-black tracking-[0.1em] text-[#14757A]">
                {
                  c.featuredEyebrow
                }
              </p>

              <h2 className="mt-1.5 text-2xl font-black md:text-3xl">
                {
                  c.featuredTitle
                }
              </h2>

            </div>

            <Link
              href={`/${currentLocale}/products`}
              className="hidden rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-4 py-2.5 text-xs font-black sm:inline-flex"
            >
              {
                c.allProducts
              }
            </Link>

          </div>

          <div className="grid gap-2 md:grid-cols-3">

            {featuredPatterns.map(
              (
                pattern
              ) => (
                <article
                  key={
                    pattern.slug
                  }
                  className="overflow-hidden rounded-[16px] border border-black/5 bg-[#F7F4EE] shadow-[0_7px_22px_rgba(14,27,42,0.045)]"
                >

                  <Link
                    href={`/${currentLocale}/products/${pattern.slug}`}
                    className="grid grid-cols-[106px_minmax(0,1fr)] items-center"
                  >

                    <div className="relative h-[126px] bg-[#101E2A]">

                      <Image
                        src={
                          pattern.image
                        }
                        alt={
                          pattern.alt[
                            currentLocale
                          ]
                        }
                        fill
                        sizes="106px"
                        className="object-contain p-3"
                      />

                    </div>

                    <div className="min-w-0 p-3.5">

                      <p className="text-[9px] font-black tracking-[0.08em] text-[#14757A]">
                        {
                          pattern.brand
                        }
                      </p>

                      <h3
                        dir="ltr"
                        className="mt-0.5 text-left text-lg font-black"
                      >
                        {
                          pattern.model
                        }
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-[#6F7782]">
                        {
                          pattern.application[
                            currentLocale
                          ]
                        }
                      </p>

                      <div
                        dir="ltr"
                        className="mt-2.5 flex flex-wrap gap-1"
                      >

                        {pattern.sizes
                          .slice(
                            0,
                            2
                          )
                          .map(
                            (
                              size
                            ) => (
                              <span
                                key={
                                  size
                                }
                                className="rounded-md bg-white px-2 py-1 text-[9px] font-black"
                              >
                                {
                                  size
                                }
                              </span>
                            )
                          )}

                      </div>

                    </div>

                  </Link>

                </article>
              )
            )}

          </div>

        </div>

      </section>

      {/* MERGED WHY + WHOLESALE + VOLUME */}
      <section className="bg-[#0E1B2A] py-8 text-white md:py-10">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">

            <div>

              <p className="text-[10px] font-black tracking-[0.1em] text-[#F28C28]">
                {
                  c.b2bEyebrow
                }
              </p>

              <h2 className="mt-1.5 max-w-xl text-2xl font-black leading-tight md:text-3xl">
                {
                  c.b2bTitle
                }
              </h2>

              <p className="mt-2.5 max-w-xl text-[13px] leading-6 text-white/52 sm:text-sm">
                {
                  c.b2bDescription
                }
              </p>

              <div className="mt-4 flex flex-wrap gap-2">

                <Link
                  href={`/${currentLocale}/wholesale`}
                  className="rounded-xl bg-[#F28C28] px-4 py-3 text-xs font-black text-[#0E1B2A]"
                >
                  {
                    c.wholesale
                  }
                </Link>

                <Link
                  href={`/${currentLocale}/container-calculator`}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-black text-white"
                  style={{
                    color:
                      "#ffffff",
                    WebkitTextFillColor:
                      "#ffffff",
                  }}
                >
                  {
                    c.calculator
                  }
                </Link>

                <Link
                  href={`/${currentLocale}/guides`}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-black text-white"
                  style={{
                    color:
                      "#ffffff",
                    WebkitTextFillColor:
                      "#ffffff",
                  }}
                >
                  {
                    c.guides
                  }
                </Link>

              </div>

            </div>

            <div className="grid grid-cols-2 gap-2">

              {advantages.map(
                (
                  item
                ) => (
                  <div
                    key={
                      item.number
                    }
                    className="rounded-[14px] border border-white/10 bg-white/[0.04] p-3.5"
                  >

                    <span className="text-[9px] font-black text-[#F28C28]">
                      {
                        item.number
                      }
                    </span>

                    <h3 className="mt-1 text-[13px] font-black sm:text-sm">
                      {
                        item.title
                      }
                    </h3>

                    <p className="mt-1 line-clamp-1 text-[10px] leading-4 text-white/42 sm:text-[11px]">
                      {
                        item.text
                      }
                    </p>

                  </div>
                )
              )}

            </div>

          </div>

        </div>

      </section>

      {/* GUIDES — compact SEO/internal-link strip */}
      <section className="bg-[#F2EFE8] py-7 md:py-8">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <div className="mb-3.5">

            <p className="text-[10px] font-black tracking-[0.1em] text-[#14757A]">
              {
                c.guideEyebrow
              }
            </p>

            <h2 className="mt-1.5 text-2xl font-black">
              {
                c.guideTitle
              }
            </h2>

          </div>

          <div className="grid gap-2.5 md:grid-cols-3">

            {tireGuides
              .slice(
                0,
                3
              )
              .map(
                (
                  guide
                ) => (
                  <Link
                    key={
                      guide.slug
                    }
                    href={`/${currentLocale}/guides/${guide.slug}`}
                    className="group rounded-[14px] border border-black/5 bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-sm"
                  >

                    <span className="text-[9px] font-black tracking-[0.08em] text-[#F28C28]">
                      {
                        guide.eyebrow[
                          currentLocale
                        ]
                      }
                    </span>

                    <h3 className="mt-1 text-[13px] font-black leading-6">
                      {
                        guide.title[
                          currentLocale
                        ]
                      }
                    </h3>

                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-black text-[#14757A] transition group-hover:gap-1.5">
                      {
                        c.read
                      }{" "}
                      →
                    </span>

                  </Link>
                )
              )}

          </div>

        </div>

      </section>

      {/* FINAL CTA — replaces the large homepage inquiry form */}
      <section className="bg-gradient-to-l from-[#F28C28] to-[#F6A64A] py-6.5 md:py-7">

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">

          <div>

            <h2 className="text-xl font-black text-[#0E1B2A] md:text-2xl">
              {
                c.finalTitle
              }
            </h2>

            <p className="mt-1 max-w-2xl text-[13px] leading-6 text-[#0E1B2A]/62">
              {
                c.finalText
              }
            </p>

          </div>

          <div className="flex shrink-0 flex-wrap gap-2">

            <Link
              href={`/${currentLocale}/quote`}
              className="rounded-xl bg-[#0E1B2A] px-5 py-3 text-sm font-black text-white"
              style={{
                color:
                  "#ffffff",
                WebkitTextFillColor:
                  "#ffffff",
              }}
            >
              {
                c.quote
              }
            </Link>

            <Link
              href={`/${currentLocale}/contact`}
              className="rounded-xl border border-[#0E1B2A]/20 bg-white/35 px-5 py-3 text-sm font-black text-[#0E1B2A]"
            >
              {
                c.contact
              }
            </Link>

          </div>

        </div>

      </section>

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}
