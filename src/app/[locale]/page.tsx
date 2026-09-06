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
  commercialLandingPages,
} from "@/data/commercialLandingPages";

import {
  getTranslations,
} from "next-intl/server";

const popularSizes = [
  "315/80R22.5",
  "385/65R22.5",
  "12R22.5",
];

const copy = {
  fa: {
    findTitle:
      "لاستیک مناسب محور خود را پیدا کنید",
    popularSizes:
      "سایزهای پرتقاضا",
    allSizes:
      "مشاهده همه سایزها",
    selected:
      "محصولات منتخب",
    allProducts:
      "مشاهده همه محصولات",
    quote:
      "استعلام قیمت",
    specs:
      "مشاهده مشخصات",
    why:
      "چرا راهور تایر؟",
    processTitle:
      "از تأمین‌کننده تا انبار شما",
    ctaTitle:
      "برای خرید عمده و دریافت قیمت با ما در تماس باشید",
    ctaText:
      "مدل و Variant موردنظر را انتخاب کنید و درخواست قیمت خود را مستقیم ارسال کنید.",
    requestQuote:
      "دریافت قیمت عمده",
  },

  en: {
    findTitle:
      "Find the right tire for your axle",
    popularSizes:
      "Popular Sizes",
    allSizes:
      "View all sizes",
    selected:
      "Selected Products",
    allProducts:
      "View all products",
    quote:
      "Request Quote",
    specs:
      "View Specs",
    why:
      "Why RAHVAR TIRE?",
    processTitle:
      "From supplier to your warehouse",
    ctaTitle:
      "Contact us for wholesale buying and pricing",
    ctaText:
      "Choose the exact model and variant and send your price request directly.",
    requestQuote:
      "Get Wholesale Quote",
  },

  ar: {
    findTitle:
      "اعثر على الإطار المناسب للمحور",
    popularSizes:
      "المقاسات الشائعة",
    allSizes:
      "عرض كل المقاسات",
    selected:
      "منتجات مختارة",
    allProducts:
      "عرض كل المنتجات",
    quote:
      "طلب سعر",
    specs:
      "عرض المواصفات",
    why:
      "لماذا RAHVAR TIRE؟",
    processTitle:
      "من المورد إلى مستودعك",
    ctaTitle:
      "تواصل معنا للشراء بالجملة والحصول على السعر",
    ctaText:
      "اختر الموديل والخيار الفني وأرسل طلب السعر مباشرة.",
    requestQuote:
      "الحصول على سعر الجملة",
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
  const {locale} = await params;

  const currentLocale: TireLocale =
    locale === "en" ||
    locale === "ar"
      ? locale
      : "fa";

  const metadata = {
    fa: {
      title:
        `${SITE_CONFIG.brandNameFa} | فروش عمده لاستیک کامیون و تایر سنگین`,
      description:
        "فروش عمده و تأمین لاستیک کامیون و تایر سنگین برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌ها. بررسی سایز، مدل و مشخصات فنی و دریافت قیمت عمده.",
      locale:
        "fa_IR",
    },
    en: {
      title:
        `${SITE_CONFIG.brandName} | Wholesale Truck Tires & Commercial Tire Supply`,
      description:
        "Wholesale truck tires for distributors, transport companies and commercial fleets. Compare sizes, models and technical specifications, then request a wholesale quote.",
      locale:
        "en_US",
    },
    ar: {
      title:
        `${SITE_CONFIG.brandName} | إطارات الشاحنات بالجملة وتوريد الإطارات التجارية`,
      description:
        "بيع وتوريد إطارات الشاحنات بالجملة للموزعين وشركات النقل والأساطيل التجارية. قارن المقاسات والموديلات والمواصفات الفنية واطلب عرض سعر.",
      locale:
        "ar",
    },
  } as const;

  const seo =
    metadata[currentLocale];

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
        fa: "/fa",
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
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
      alternateLocale:
        currentLocale === "fa"
          ? ["en_US", "ar"]
          : currentLocale === "ar"
            ? ["fa_IR", "en_US"]
            : ["fa_IR", "ar"],
      images: [
        {
          url:
            "/images/hero/rahvar-merged-hero.png",
          width: 1200,
          height: 630,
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
        "/images/hero/rahvar-merged-hero.png",
      ],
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

export default async function Home({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}) {
  const {locale} = await params;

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
    copy[currentLocale];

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

  const categories = [
    {
      title:
        t("steer"),
      code:
        "STEER",
      href:
        `/${currentLocale}/products?axle=MULTI_POSITION&application=LONG_HAUL_HIGH_SPEED`,
      image:
        "/images/tires/copartner-dark/cp963.jpg",
    },
    {
      title:
        t("drive"),
      code:
        "DRIVE",
      href:
        `/${currentLocale}/products?axle=DRIVE`,
      image:
        "/images/tires/copartner-dark/cp157a.jpg",
    },
    {
      title:
        t("trailer"),
      code:
        "TRAILER",
      href:
        `/${currentLocale}/products?axle=TRAILER`,
      image:
        "/images/tires/copartner-dark/cp586.jpg",
    },
    {
      title:
        t("offroad"),
      code:
        "ON/OFF ROAD",
      href:
        `/${currentLocale}/products?application=MINING_BUILDING`,
      image:
        "/images/tires/copartner-dark/cp776.jpg",
    },
  ];

  const sizeCards =
    popularSizes.map(
      (size) => ({
        size,
        pattern:
          tirePatterns.find(
            (pattern) =>
              pattern.sizes.includes(
                size
              )
          ) ||
          tirePatterns[0],
      })
    );

  const preferredModels = [
    "CP157",
    "CP157A",
    "CP158",
  ];

  const featuredPatterns =
    preferredModels
      .map(
        (model) =>
          tirePatterns.find(
            (pattern) =>
              pattern.model ===
              model
          )
      )
      .filter(
        (
          pattern
        ): pattern is (typeof tirePatterns)[number] =>
          pattern !==
          undefined
      )
      .slice(0, 3);

  const fallbackFeatured =
    featuredPatterns.length ===
    3
      ? featuredPatterns
      : tirePatterns.slice(
          0,
          3
        );

  const advantages = [
    {
      number: "01",
      title:
        t("adv1"),
      text:
        t("adv1Text"),
      icon:
        <ShieldIcon />,
    },
    {
      number: "02",
      title:
        t("adv2"),
      text:
        t("adv2Text"),
      icon:
        <GlobeIcon />,
    },
    {
      number: "03",
      title:
        t("adv3"),
      text:
        t("adv3Text"),
      icon:
        <SupplyIcon />,
    },
    {
      number: "04",
      title:
        t("adv4"),
      text:
        t("adv4Text"),
      icon:
        <WholesaleIcon />,
    },
  ];

  const process = {
    fa: [
      ["01", "درخواست استعلام", "انتخاب مدل، Variant و تعداد"],
      ["02", "تأیید مشخصات", "بررسی مشخصات فنی و نیاز سفارش"],
      ["03", "دریافت پیشنهاد", "اعلام قیمت و شرایط تجاری"],
      ["04", "ثبت سفارش", "تأیید نهایی و برنامه‌ریزی تأمین"],
      ["05", "کنترل کالا", "بررسی سفارش پیش از حمل"],
      ["06", "حمل و تحویل", "هماهنگی ارسال تا مقصد"],
    ],
    en: [
      ["01", "RFQ", "Choose model, variant and quantity"],
      ["02", "Specification Check", "Review technical requirements"],
      ["03", "Commercial Offer", "Receive price and trade terms"],
      ["04", "Order Confirmation", "Confirm and plan supply"],
      ["05", "Goods Check", "Review order before shipment"],
      ["06", "Shipping & Delivery", "Coordinate transport to destination"],
    ],
    ar: [
      ["01", "طلب عرض سعر", "اختيار الموديل والخيار والكمية"],
      ["02", "تأكيد المواصفات", "مراجعة المتطلبات الفنية"],
      ["03", "العرض التجاري", "استلام السعر والشروط"],
      ["04", "تأكيد الطلب", "التأكيد وتخطيط التوريد"],
      ["05", "فحص البضاعة", "مراجعة الطلب قبل الشحن"],
      ["06", "الشحن والتسليم", "تنسيق النقل إلى الوجهة"],
    ],
  } as const;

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

      {/* Final merged hero — truck left, tire right */}
      <section className="bg-[#071421] pt-[66px] text-white sm:pt-[74px]">

        <div className="relative min-h-[455px] overflow-hidden lg:min-h-[500px]">

          <Image
            src="/images/hero/rahvar-merged-hero.png"
            alt={`${SITE_CONFIG.brandName} wholesale truck tire supply`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Keep both truck and tire visible while giving the center copy enough contrast. */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071421]/12 via-[#071421]/44 to-[#071421]/12" />
          <div className="absolute inset-y-0 left-[32%] right-[32%] hidden bg-[#071421]/14 blur-2xl lg:block" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071421]/40 to-transparent" />

          <div className="relative z-10 mx-auto flex min-h-[455px] max-w-7xl items-center justify-center px-5 sm:px-6 lg:min-h-[500px]">

            <div className="max-w-[650px] text-center">

              <p className="text-sm font-black text-white/82">
                {t("heroEyebrow")}
              </p>

              <h1 className="mt-3 text-[38px] font-black leading-[1.1] text-white sm:text-[50px] lg:text-[58px]">
                {t("heroTitle1")}
                <br />
                {t("heroTitle2")}
              </h1>

              <div className="mx-auto mt-3.5 h-[2px] w-16 rounded-full bg-[#F28C28]" />

              <p className="mx-auto mt-4 max-w-[600px] text-[13px] leading-6 text-white/76 sm:text-[14px] sm:leading-7">
                {t("heroDescription")}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">

                <Link
                  href={`/${currentLocale}/quote`}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-lg bg-[#F28C28] px-7 text-sm font-black text-[#0E1B2A] shadow-[0_12px_28px_rgba(242,140,40,0.22)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
                >
                  {c.requestQuote}
                </Link>

                <Link
                  href={`/${currentLocale}/products`}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-lg border border-white/65 bg-[#071421]/20 px-7 text-sm font-black text-white backdrop-blur-[2px] transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  {t("viewProducts")}
                </Link>

              </div>

            </div>

          </div>

        </div>

        {/* Trust bar */}
        <div className="border-t border-white/10 bg-[#0C2C4A]">

          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-5 sm:px-6 lg:grid-cols-4">

            {advantages.map(
              (item) => (
                <div
                  key={item.number}
                  className="flex min-h-[72px] items-center gap-3 px-3 py-3.5 lg:px-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center text-white/90">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-[12px] font-black text-white sm:text-sm">
                      {item.title}
                    </p>

                    <p className="mt-1 line-clamp-1 text-[10px] leading-4 text-white/48 sm:text-[11px]">
                      {item.text}
                    </p>
                  </div>
                </div>
              )
            )}

          </div>

        </div>

      </section>

      {/* Search */}
      <section className="border-b border-black/5 bg-white py-3">

        <div className="mx-auto max-w-3xl px-5 sm:px-6">

          <HomeProductSearch
            locale={
              currentLocale
            }
            patterns={
              searchPatterns
            }
          />

        </div>

      </section>

      {/* Applications */}
      <section className="bg-[#F7F4EE] py-7 md:py-9">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <h2 className="text-center text-2xl font-black md:text-3xl">
            {c.findTitle}
          </h2>

          <div className="mx-auto mt-2 h-[2px] w-14 bg-[#F28C28]" />

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">

            {categories.map(
              (category) => (
                <Link
                  key={
                    category.code
                  }
                  href={
                    category.href
                  }
                  className="group relative min-h-[142px] overflow-hidden rounded-[12px] shadow-[0_10px_26px_rgba(14,27,42,0.09)]"
                >
                  <Image
                    src={
                      category.image
                    }
                    alt={
                      category.title
                    }
                    fill
                    sizes="(max-width:768px) 50vw,25vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-[#071421]/88 via-[#071421]/42 to-transparent" />

                  <div className="absolute inset-0 flex flex-col justify-center p-4.5 text-white">
                    <strong className="text-lg font-black sm:text-xl">
                      {
                        category.title
                      }
                    </strong>

                    <span className="mt-1 text-[11px] font-bold tracking-[0.04em] text-white/75">
                      {
                        category.code
                      }
                    </span>

                    <span className="mt-3.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/70 text-base transition group-hover:border-[#F28C28] group-hover:bg-[#F28C28] group-hover:text-[#0E1B2A]">
                      →
                    </span>
                  </div>
                </Link>
              )
            )}

          </div>

        </div>

      </section>

      {/* Popular sizes + selected products */}
      <section className="bg-white py-8 md:py-10">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <div className="space-y-6">

            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xl font-black">
                {c.popularSizes}
              </h2>

              <Link
                data-hover-text="true"
                href={`/${currentLocale}/products`}
                className="text-xs font-bold text-[#52606D]"
              >
                {c.allSizes} →
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-3">

              {sizeCards.map(
                ({
                  size,
                  pattern,
                }) => (
                  <Link
                    key={size}
                    href={`/${currentLocale}/products?size=${encodeURIComponent(
                      size
                    )}`}
                    className="group grid min-h-[138px] grid-cols-[104px_minmax(0,1fr)] overflow-hidden rounded-[10px] border border-black/5 bg-[#FBFAF7] transition hover:-translate-y-0.5 hover:border-[#F28C28]/40 hover:shadow-[0_10px_26px_rgba(14,27,42,0.08)]"
                  >
                    <div className="relative bg-white">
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
                        sizes="104px"
                        className="object-contain p-2.5"
                      />
                    </div>

                    <div className="flex flex-col justify-center p-3.5">
                      <strong
                        dir="ltr"
                        className="text-left text-[15px] font-black"
                      >
                        {size}
                      </strong>

                      <span className="mt-2 text-[11px] font-bold text-[#52606D]">
                        {
                          pattern.axle[
                            currentLocale
                          ]
                        }
                      </span>

                      <span className="mt-1 line-clamp-1 text-[10px] text-[#7A8592]">
                        {
                          pattern.application[
                            currentLocale
                          ]
                        }
                      </span>
                    </div>
                  </Link>
                )
              )}

            </div>

            <div className="flex items-end justify-between gap-4 pt-1">
              <h2 className="text-xl font-black">
                {c.selected}
              </h2>

              <Link
                data-hover-text="true"
                href={`/${currentLocale}/products`}
                className="text-xs font-bold text-[#52606D]"
              >
                {c.allProducts} →
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-3">

              {fallbackFeatured.map(
                (pattern) => {
                  const firstVariant =
                    pattern.variants[0];

                  return (
                    <article
                      key={
                        pattern.slug
                      }
                      className="overflow-hidden rounded-[10px] border border-black/5 bg-white shadow-[0_7px_20px_rgba(14,27,42,0.05)]"
                    >
                      <div className="grid grid-cols-[108px_minmax(0,1fr)]">

                        <div className="relative min-h-[148px] bg-[#F7F4EE]">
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
                            sizes="108px"
                            className="object-contain p-2.5"
                          />
                        </div>

                        <div className="p-3.5">

                          <p className="text-[9px] font-black tracking-[0.08em] text-[#14757A]">
                            {
                              pattern.brand
                            }
                          </p>

                          <h3
                            dir="ltr"
                            className="mt-1 text-left text-lg font-black"
                          >
                            {
                              pattern.model
                            }
                          </h3>

                          <p
                            dir="ltr"
                            className="mt-1 text-left text-[10px] font-bold text-[#6F7782]"
                          >
                            {
                              pattern.sizes[0]
                            }
                          </p>

                          {firstVariant && (
                            <p
                              dir="ltr"
                              className="mt-1 text-left text-[10px] text-[#7A8592]"
                            >
                              {
                                firstVariant.pr
                              }{" "}
                              ·{" "}
                              {
                                firstVariant.technical.loadIndex ||
                                "—"
                              }
                            </p>
                          )}

                        </div>

                      </div>

                      <div className="grid grid-cols-2 gap-1.5 border-t border-black/5 p-2.5">
                        <Link
                          href={`/${currentLocale}/products/${pattern.slug}`}
                          className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#0E1B2A]/15 text-[10px] font-black transition hover:border-[#F28C28] hover:text-[#F28C28]"
                        >
                          {c.specs}
                        </Link>

                        <Link
                          href={`/${currentLocale}/products/${pattern.slug}#variants`}
                          className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#F28C28] text-[10px] font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
                        >
                          {c.quote}
                        </Link>
                      </div>
                    </article>
                  );
                }
              )}

            </div>

          </div>

          

        </div>

      </section>

      {/* Why RAHVAR */}
      <section className="bg-[#0C2540] py-7 text-white md:py-9">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <h2 className="mb-4 text-lg font-black md:text-xl">
            {c.why}
          </h2>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">

            {advantages.map(
              (item) => (
                <div
                  key={
                    item.number
                  }
                  className="rounded-[10px] border border-white/10 bg-white/[0.045] p-3.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center text-white">
                    {item.icon}
                  </div>

                  <h3 className="mt-2.5 text-[13px] font-black sm:text-sm">
                    {
                      item.title
                    }
                  </h3>

                  <p className="mt-1 text-[10px] leading-4.5 text-white/50 sm:text-[11px]">
                    {
                      item.text
                    }
                  </p>
                </div>
              )
            )}

          </div>

        </div>

      </section>

      {/* 6-step supply flow */}
      <section className="bg-[#F7F4EE] py-8 md:py-10">

        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <h2 className="text-center text-2xl font-black md:text-3xl">
            {c.processTitle}
          </h2>

          <div className="mx-auto mt-2 h-[2px] w-14 bg-[#F28C28]" />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">

            {process[
              currentLocale
            ].map(
              (
                step,
                index
              ) => (
                <div
                  key={
                    step[0]
                  }
                  className="relative text-center"
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0C2540] text-sm font-black text-white shadow-[0_6px_16px_rgba(12,37,64,0.12)] ring-4 ring-white">
                    {
                      index + 1
                    }
                  </div>

                  <h3 className="mt-2.5 text-[12px] font-black">
                    {
                      step[1]
                    }
                  </h3>

                  <p className="mt-1 text-[10px] leading-4.5 text-[#6F7782]">
                    {
                      step[2]
                    }
                  </p>

                  {index <
                    5 && (
                    <div className="absolute start-[68%] top-[22px] hidden w-[64%] border-t-2 border-dashed border-[#0C2540]/22 lg:block" />
                  )}
                </div>
              )
            )}

          </div>

        </div>

      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0A2035] via-[#0C2540] to-[#122E49] py-6.5 text-white">

        <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_80%_50%,#F28C28_0,transparent_34%)]" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-xl font-black md:text-2xl">
              {c.ctaTitle}
            </h2>
            <p className="mt-1.5 text-[12px] leading-6 text-white/55">
              {c.ctaText}
            </p>
          </div>

          <Link
            href={`/${currentLocale}/quote`}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#F28C28] px-6 text-sm font-black text-[#0E1B2A] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
          >
            {c.requestQuote}
          </Link>

        </div>

      </section>

      <section className="border-t border-black/5 bg-white py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          <div>
            <p className="text-[11px] font-black tracking-[0.14em] text-[#14757A]">
              {currentLocale === "fa"
                ? "مسیرهای خرید"
                : currentLocale === "ar"
                  ? "مسارات الشراء"
                  : "BUYER PATHS"}
            </p>

            <h2 className="mt-1 text-2xl font-black text-[#0E1B2A] md:text-3xl">
              {currentLocale === "fa"
                ? "از نیاز واقعی به shortlist برسید"
                : currentLocale === "ar"
                  ? "من الاحتياج الفعلي إلى قائمة مختصرة"
                  : "Start with the real buying requirement"}
            </h2>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {commercialLandingPages.map(
              (item) => (
                <Link
                  key={item.slug}
                  href={`/${currentLocale}/solutions/${item.slug}`}
                  className="group rounded-2xl border border-black/7 bg-[#F7F4EE] p-4 transition hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:bg-white"
                >
                  <p className="text-[10px] font-black tracking-[0.12em] text-[#14757A]">
                    {item.eyebrow[currentLocale]}
                  </p>

                  <h3 className="mt-2 text-[15px] font-black leading-6 text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                    {item.title[currentLocale]}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-[#52606D]">
                    {item.description[currentLocale]}
                  </p>

                  <span className="mt-3 inline-flex text-xs font-black text-[#0E1B2A]">
                    →
                  </span>
                </Link>
              )
            )}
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

function ShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-8 w-8"
      aria-hidden="true"
    >
      <path
        d="M12 3 20 6v5c0 5.2-3.2 8.5-8 10-4.8-1.5-8-4.8-8-10V6l8-3Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m8.5 12 2.2 2.2 4.8-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-8 w-8"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M3.5 12h17M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21M12 3C9.6 5.5 8.4 8.5 8.4 12S9.6 18.5 12 21"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function SupplyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-8 w-8"
      aria-hidden="true"
    >
      <path
        d="m4 7 8-4 8 4-8 4-8-4Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M4 7v10l8 4 8-4V7M12 11v10"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function WholesaleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-8 w-8"
      aria-hidden="true"
    >
      <path
        d="M4 7h16v10H4V7Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8 7V4h8v3M7 17v3M17 17v3M8 12h8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
