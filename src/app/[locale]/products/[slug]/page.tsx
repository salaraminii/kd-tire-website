import type {Metadata} from "next";

import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductVariantSelector from "@/components/ProductVariantSelector";

import {
  getTirePatternBySlug,
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

type PageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

const locales: TireLocale[] = [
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

function getSiteUrl() {
  return (
    process.env
      .NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

function getUniqueValues(
  values: Array<
    string | null | undefined
  >
) {
  return Array.from(
    new Set(
      values.filter(
        (value): value is string =>
          Boolean(value)
      )
    )
  );
}

const text = {
  fa: {
    back:
      "بازگشت به محصولات",

    available:
      "سایزهای موجود",

    variants:
      "Variant فنی",

    overview:
      "معرفی مدل",

    application:
      "کاربرد",

    axle:
      "محور",

    pattern:
      "Pattern",

    variantsTitle:
      "Variantهای موجود",

    variantsText:
      "تمام سایزها و مشخصات فنی موجود برای این Pattern را مقایسه کنید و Variant مناسب سفارش خود را انتخاب کنید.",

    catalogue:
      "اطلاعات فنی براساس کاتالوگ رسمی",

    wholesale:
      "مناسب سفارش عمده",

    container:
      "سفارش کانتینری",

    commercial:
      "تأمین B2B",

    chooseVariant:
      "انتخاب Variant و درخواست قیمت",

    viewSpecs:
      "مشاهده مشخصات فنی",

    quickSpecs:
      "مشخصات سریع",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    rim:
      "Rim",

    varies:
      "براساس Variant",
  },

  en: {
    back:
      "Back to Products",

    available:
      "Available Sizes",

    variants:
      "Technical Variants",

    overview:
      "Pattern Overview",

    application:
      "Application",

    axle:
      "Axle",

    pattern:
      "Pattern",

    variantsTitle:
      "Available Variants",

    variantsText:
      "Compare all available sizes and technical specifications for this pattern and select the exact variant required for your order.",

    catalogue:
      "Technical data based on official catalogue",

    wholesale:
      "Wholesale Supply",

    container:
      "Container Orders",

    commercial:
      "B2B Supply",

    chooseVariant:
      "Choose Variant & Request Quote",

    viewSpecs:
      "View Technical Specs",

    quickSpecs:
      "Quick Specifications",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    rim:
      "Rim",

    varies:
      "Varies by Variant",
  },

  ar: {
    back:
      "العودة إلى المنتجات",

    available:
      "المقاسات المتاحة",

    variants:
      "خيارات فنية",

    overview:
      "نظرة عامة على النمط",

    application:
      "الاستخدام",

    axle:
      "المحور",

    pattern:
      "النمط",

    variantsTitle:
      "الخيارات الفنية المتاحة",

    variantsText:
      "قارن جميع المقاسات والمواصفات الفنية المتاحة لهذا النمط واختر الخيار المناسب لطلبك.",

    catalogue:
      "البيانات الفنية وفق الكتالوج الرسمي",

    wholesale:
      "توريد بالجملة",

    container:
      "طلبات الحاويات",

    commercial:
      "توريد B2B",

    chooseVariant:
      "اختيار الخيار وطلب السعر",

    viewSpecs:
      "عرض المواصفات الفنية",

    quickSpecs:
      "المواصفات السريعة",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    rim:
      "Rim",

    varies:
      "حسب الخيار",
  },
};

export function generateStaticParams() {
  return locales.flatMap(
    (locale) =>
      tirePatterns.map(
        (pattern) => ({
          locale,
          slug:
            pattern.slug,
        })
      )
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {locale, slug} =
    await params;

  const currentLocale =
    getLocale(locale);

  const pattern =
    getTirePatternBySlug(
      slug
    );

  if (!pattern) {
    return {
      title:
        "Product Not Found | KD Tire",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const siteUrl =
    getSiteUrl();

  const title =
    currentLocale === "fa"
      ? `لاستیک کامیون ${pattern.brand} ${pattern.model} | KD Tire`
      : currentLocale ===
          "ar"
        ? `إطار شاحنة ${pattern.brand} ${pattern.model} | KD Tire`
        : `${pattern.brand} ${pattern.model} Truck Tire | KD Tire`;

  const description =
    pattern.description[
      currentLocale
    ];

  const canonical =
    `/${currentLocale}/products/${pattern.slug}`;

  return {
    metadataBase:
      new URL(siteUrl),

    title: {
      absolute: title,
    },

    description,

    alternates: {
      canonical,

      languages: {
        fa:
          `/fa/products/${pattern.slug}`,

        en:
          `/en/products/${pattern.slug}`,

        ar:
          `/ar/products/${pattern.slug}`,

        "x-default":
          `/en/products/${pattern.slug}`,
      },
    },

    openGraph: {
      type: "website",

      siteName:
        "KD Tire",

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

      title,

      description,

      url:
        canonical,

      images: [
        {
          url:
            `${siteUrl}${pattern.image}`,

          alt:
            pattern.alt[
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
        `${siteUrl}${pattern.image}`,
      ],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductPatternPage({
  params,
}: PageProps) {
  const {locale, slug} =
    await params;

  const currentLocale =
    getLocale(locale);

  const pattern =
    getTirePatternBySlug(
      slug
    );

  if (!pattern) {
    notFound();
  }

  const t =
    text[currentLocale];

  const siteUrl =
    getSiteUrl();

  const prValues =
    getUniqueValues(
      pattern.variants.map(
        (variant) =>
          variant.pr
      )
    );

  const loadIndexValues =
    getUniqueValues(
      pattern.variants.map(
        (variant) =>
          variant.technical
            .loadIndex
      )
    );

  const speedRatingValues =
    getUniqueValues(
      pattern.variants.map(
        (variant) =>
          variant.technical
            .speedRating
      )
    );

  const rimValues =
    getUniqueValues(
      pattern.variants.map(
        (variant) =>
          variant.technical.rim
      )
    );

  const formatSpecValues = (
    values: string[]
  ) => {
    if (values.length === 0) {
      return "—";
    }

    if (values.length <= 3) {
      return values.join(" / ");
    }

    return t.varies;
  };

  const productSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "ProductGroup",

    name:
      `${pattern.brand} ${pattern.model}`,

    description:
      pattern.description[
        currentLocale
      ],

    brand: {
      "@type":
        "Brand",

      name:
        pattern.brand,
    },

    productGroupID:
      pattern.slug,

    url:
      `${siteUrl}/${currentLocale}/products/${pattern.slug}`,

    image: [
      `${siteUrl}${pattern.image}`,
    ],

    variesBy: [
      "https://schema.org/size",
    ],

    hasVariant:
      pattern.variants.map(
        (variant) => ({
          "@type":
            "Product",

          name:
            `${variant.brand} ${variant.model} ${variant.size} ${variant.pr}`,

          sku:
            variant.slug,

          size:
            variant.size,

          image:
            `${siteUrl}${variant.image}`,

          additionalProperty:
            [
              {
                "@type":
                  "PropertyValue",

                name:
                  "PR",

                value:
                  variant.pr,
              },

              ...(variant
                .technical
                .loadIndex
                ? [
                    {
                      "@type":
                        "PropertyValue",

                      name:
                        "Load Index",

                      value:
                        variant
                          .technical
                          .loadIndex,
                    },
                  ]
                : []),

              ...(variant
                .technical
                .speedRating
                ? [
                    {
                      "@type":
                        "PropertyValue",

                      name:
                        "Speed Rating",

                      value:
                        variant
                          .technical
                          .speedRating,
                    },
                  ]
                : []),

              ...(variant
                .technical
                .rim
                ? [
                    {
                      "@type":
                        "PropertyValue",

                      name:
                        "Rim",

                      value:
                        variant
                          .technical
                          .rim,
                    },
                  ]
                : []),

              ...(variant
                .technical
                .treadDepthMm !==
              null
                ? [
                    {
                      "@type":
                        "PropertyValue",

                      name:
                        "Tread Depth",

                      value:
                        `${variant.technical.treadDepthMm} mm`,
                    },
                  ]
                : []),
            ],
        })
      ),
  };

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

        name:
          currentLocale ===
          "fa"
            ? "خانه"
            : currentLocale ===
                "ar"
              ? "الرئيسية"
              : "Home",

        item:
          `${siteUrl}/${currentLocale}`,
      },

      {
        "@type":
          "ListItem",

        position: 2,

        name:
          currentLocale ===
          "fa"
            ? "محصولات"
            : currentLocale ===
                "ar"
              ? "المنتجات"
              : "Products",

        item:
          `${siteUrl}/${currentLocale}/products`,
      },

      {
        "@type":
          "ListItem",

        position: 3,

        name:
          `${pattern.brand} ${pattern.model}`,

        item:
          `${siteUrl}/${currentLocale}/products/${pattern.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              productSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-20 pt-36 text-white">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#14757A]/15 blur-[120px]" />

        <div className="absolute -bottom-52 left-10 h-[420px] w-[420px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <Link
            href={`/${currentLocale}/products`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white/50 transition hover:text-[#F28C28]"
          >
            ← {t.back}
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">

            {/* INFO */}
            <div>

              <p className="text-sm font-black tracking-[0.16em] text-[#F28C28]">
                {
                  pattern.brand
                }
              </p>

              <h1 className="mt-3 text-5xl font-black md:text-7xl">
                {
                  pattern.model
                }
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
                {
                  pattern
                    .description[
                    currentLocale
                  ]
                }
              </p>

              <div className="mt-7 flex flex-wrap gap-3">

                <span className="rounded-full bg-[#F28C28] px-4 py-2 text-sm font-black text-[#0E1B2A]">
                  {
                    pattern.axle[
                      currentLocale
                    ]
                  }
                </span>

                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-black text-white/70">
                  {
                    pattern
                      .application[
                      currentLocale
                    ]
                  }
                </span>

                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-black text-white/70">
                  {
                    pattern.variants
                      .length
                  }{" "}
                  {t.variants}
                </span>

              </div>

              {/* QUICK SPECS */}
              <div className="mt-8 max-w-2xl">

                <p className="text-sm font-black text-white/45">
                  {t.quickSpecs}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">

                  <QuickSpec
                    label={t.pr}
                    value={
                      formatSpecValues(
                        prValues
                      )
                    }
                  />

                  <QuickSpec
                    label={t.loadIndex}
                    value={
                      formatSpecValues(
                        loadIndexValues
                      )
                    }
                  />

                  <QuickSpec
                    label={t.speedRating}
                    value={
                      formatSpecValues(
                        speedRatingValues
                      )
                    }
                  />

                  <QuickSpec
                    label={t.rim}
                    value={
                      formatSpecValues(
                        rimValues
                      )
                    }
                  />

                </div>

              </div>

              {/* AVAILABLE SIZES */}
              <div className="mt-8">

                <p className="text-sm font-black text-white/45">
                  {t.available}
                </p>

                <div
                  className="mt-3 flex flex-wrap gap-2"
                  dir="ltr"
                >

                  {pattern.sizes.map(
                    (size) => (
                      <span
                        key={size}
                        className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-black"
                      >
                        {size}
                      </span>
                    )
                  )}

                </div>

              </div>

              {/* PRIMARY CTA */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                <a
                  href="#variants"
                  className="inline-flex min-h-[58px] items-center justify-center rounded-xl bg-[#F28C28] px-7 text-center text-sm font-black text-[#0E1B2A] shadow-[0_16px_45px_rgba(242,140,40,0.22)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
                >
                  {t.chooseVariant}
                </a>

                <a
                  href="#overview"
                  className="inline-flex min-h-[58px] items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 text-center text-sm font-black text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  {t.viewSpecs}
                </a>

              </div>

              {/* B2B TAGS */}
              <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">

                  <span className="text-[#F28C28]">
                    ✓
                  </span>

                  <p className="mt-2 text-sm font-black">
                    {t.wholesale}
                  </p>

                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">

                  <span className="text-[#F28C28]">
                    ✓
                  </span>

                  <p className="mt-2 text-sm font-black">
                    {t.container}
                  </p>

                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">

                  <span className="text-[#F28C28]">
                    ✓
                  </span>

                  <p className="mt-2 text-sm font-black">
                    {t.commercial}
                  </p>

                </div>

              </div>

            </div>

            {/* IMAGE */}
            <div className="relative">

              <div className="relative min-h-[520px] overflow-hidden rounded-[32px] border border-white/10 bg-[#F7F4EE] shadow-[0_35px_100px_rgba(0,0,0,0.3)]">

                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent" />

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
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8 md:p-10"
                />

                <div className="absolute bottom-5 left-5 rounded-full border border-[#0E1B2A]/10 bg-white/90 px-4 py-2 text-xs font-black text-[#0E1B2A] shadow-sm backdrop-blur">
                  {
                    pattern.brand
                  }{" "}
                  {
                    pattern.model
                  }
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* OVERVIEW */}
      <section id="overview" className="scroll-mt-28 border-b border-[#0E1B2A]/5 bg-white py-9 md:py-11">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_560px] lg:items-center">

            <div className="max-w-2xl">

              <p className="text-[11px] font-black tracking-[0.14em] text-[#14757A]">
                KD TIRE
              </p>

              <h2 className="mt-1.5 text-2xl font-black md:text-3xl">
                {t.overview}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#6F7782] md:text-[15px]">
                {
                  pattern
                    .description[
                    currentLocale
                  ]
                }
              </p>

            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">

              <div className="rounded-[16px] border border-[#0E1B2A]/5 bg-[#F7F4EE] px-4 py-3">

                <p className="text-[10px] font-bold text-[#6F7782]">
                  {t.pattern}
                </p>

                <p className="mt-1 text-base font-black">
                  {
                    pattern.pattern
                  }
                </p>

              </div>

              <div className="rounded-[16px] border border-[#0E1B2A]/5 bg-[#F7F4EE] px-4 py-3">

                <p className="text-[10px] font-bold text-[#6F7782]">
                  {t.axle}
                </p>

                <p className="mt-1 text-sm font-black">
                  {
                    pattern.axle[
                      currentLocale
                    ]
                  }
                </p>

              </div>

              <div className="rounded-[16px] border border-[#0E1B2A]/5 bg-[#F7F4EE] px-4 py-3">

                <p className="text-[10px] font-bold text-[#6F7782]">
                  {t.application}
                </p>

                <p className="mt-1 text-sm font-black">
                  {
                    pattern
                      .application[
                      currentLocale
                    ]
                  }
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* VARIANTS */}
      <section id="variants" className="scroll-mt-28 bg-[#F7F4EE] py-14 md:py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <p className="text-xs font-black text-[#14757A]">
              {t.catalogue}
            </p>

            <h2 className="mt-2 text-3xl font-black md:text-4xl">
              {t.variantsTitle}
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#6F7782] md:text-[15px]">
              {
                t.variantsText
              }
            </p>

          </div>

          <div className="mt-8">

            <ProductVariantSelector
              locale={
                currentLocale
              }
              variants={
                pattern.variants
              }
            />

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

function QuickSpec({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">

      <p className="text-[11px] font-bold text-white/45">
        {label}
      </p>

      <p
        dir="ltr"
        className="mt-2 text-left text-sm font-black text-white"
      >
        {value}
      </p>

    </div>
  );
}
