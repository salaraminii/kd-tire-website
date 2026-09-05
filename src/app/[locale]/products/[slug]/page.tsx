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
        "Product Not Found | RAHVAR TIRE",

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
      ? `لاستیک کامیون ${pattern.brand} ${pattern.model} | RAHVAR TIRE`
      : currentLocale ===
          "ar"
        ? `إطار شاحنة ${pattern.brand} ${pattern.model} | RAHVAR TIRE`
        : `${pattern.brand} ${pattern.model} Truck Tire | RAHVAR TIRE`;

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
        "RAHVAR TIRE",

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

  const patternSummary =
    currentLocale === "fa"
      ? `لاستیک کامیونی ${pattern.brand} ${pattern.model} برای ${pattern.axle.fa} و کاربرد ${pattern.application.fa}؛ دارای ${pattern.variants.length} Variant فنی در ${pattern.sizes.length} سایز موجود.`
      : currentLocale === "ar"
        ? `إطار شاحنة ${pattern.brand} ${pattern.model} للمحور ${pattern.axle.ar} واستخدام ${pattern.application.ar}؛ متوفر في ${pattern.variants.length} خيارات فنية و${pattern.sizes.length} مقاسات.`
        : `${pattern.brand} ${pattern.model} truck tire for ${pattern.axle.en} and ${pattern.application.en} applications, available in ${pattern.variants.length} technical variants across ${pattern.sizes.length} sizes.`;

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

    category:
      "Commercial Truck Tires",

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
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-9 pt-24 text-white">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#14757A]/15 blur-[120px]" />

        <div className="absolute -bottom-52 left-10 h-[420px] w-[420px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <Link
            href={`/${currentLocale}/products`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white/50 transition hover:text-[#F28C28]"
          >
            ← {t.back}
          </Link>

          <div className="mt-4 grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">

            {/* INFO */}
            <div>

              <Link
                href={`/${currentLocale}/brands/${pattern.brand.toLowerCase()}`}
                className="inline-flex text-sm font-black tracking-[0.16em] text-[#F28C28] transition hover:text-[#FFAB55]"
              >
                {pattern.brand}
              </Link>

              <h1 className="mt-1.5 text-4xl font-black md:text-5xl">
                {
                  pattern.model
                }
              </h1>

              <p className="mt-3 max-w-xl text-[14px] leading-6 text-white/65 md:text-[15px]">
                {patternSummary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">

                <span className="rounded-full bg-[#F28C28] px-3.5 py-2 text-xs font-black text-[#0E1B2A]">
                  {
                    pattern.axle[
                      currentLocale
                    ]
                  }
                </span>

                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-black text-white/70">
                  {
                    pattern
                      .application[
                      currentLocale
                    ]
                  }
                </span>

                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-black text-white/70">
                  {
                    pattern.variants
                      .length
                  }{" "}
                  {t.variants}
                </span>

              </div>

              {/* PRIMARY CTA */}
              <div className="mt-5">

                <a
                  href="#variants"
                  className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-[#F28C28] px-6 text-center text-sm font-black text-[#0E1B2A] shadow-[0_14px_36px_rgba(242,140,40,0.18)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
                >
                  {t.chooseVariant}
                </a>

              </div>

            </div>

            {/* IMAGE */}
            <div className="relative">

              <div className="relative min-h-[360px] overflow-hidden rounded-[26px] border border-white/10 bg-[#F7F4EE] shadow-[0_28px_70px_rgba(0,0,0,0.26)] md:min-h-[395px]">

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
                  className="object-contain p-6 md:p-7"
                />

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* VARIANTS */}
      <section id="variants" className="scroll-mt-28 bg-[#F7F4EE] py-3.5 md:py-5">

        <div className="mx-auto max-w-7xl px-6">

          <ProductVariantSelector
            locale={
              currentLocale
            }
            variants={
              pattern.variants
            }
          />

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

