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

    relatedProducts:
      "محصولات مرتبط",

    relatedProductsText:
      "مدل‌های نزدیک از نظر محور یا نوع کاربری را برای مقایسه بررسی کنید.",

    buyingGuides:
      "راهنمای انتخاب لاستیک کامیون",

    buyingGuidesText:
      "قبل از سفارش عمده، این راهنماهای فنی را برای انتخاب دقیق‌تر بررسی کنید.",

    viewProduct:
      "مشاهده محصول",

    readGuide:
      "مطالعه راهنما",

    home:
      "خانه",

    products:
      "محصولات",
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

    relatedProducts:
      "Related Truck Tires",

    relatedProductsText:
      "Compare nearby patterns with a similar axle position or service application.",

    buyingGuides:
      "Truck Tire Buying Guides",

    buyingGuidesText:
      "Review these technical guides before placing a wholesale order.",

    viewProduct:
      "View Product",

    readGuide:
      "Read Guide",

    home:
      "Home",

    products:
      "Products",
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

    relatedProducts:
      "إطارات شاحنات ذات صلة",

    relatedProductsText:
      "قارن الأنماط القريبة من حيث المحور أو نوع الاستخدام.",

    buyingGuides:
      "أدلة اختيار إطارات الشاحنات",

    buyingGuidesText:
      "راجع هذه الأدلة الفنية قبل إرسال طلب شراء بالجملة.",

    viewProduct:
      "عرض المنتج",

    readGuide:
      "قراءة الدليل",

    home:
      "الرئيسية",

    products:
      "المنتجات",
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
      title: {
        absolute:
          "Product Not Found | RAHVAR TIRE",
      },

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const siteUrl =
    getSiteUrl();

  const sizeSummary =
    pattern.sizes
      .slice(0, 3)
      .join("، ");

  const title =
    currentLocale === "fa"
      ? `${pattern.brand} ${pattern.model} | مشخصات و سایز لاستیک کامیون | RAHVAR TIRE`
      : currentLocale ===
          "ar"
        ? `${pattern.brand} ${pattern.model} | مقاسات ومواصفات إطار الشاحنة | RAHVAR TIRE`
        : `${pattern.brand} ${pattern.model} Truck Tire Sizes & Specs | RAHVAR TIRE`;

  const description =
    currentLocale === "fa"
      ? `${pattern.brand} ${pattern.model} برای ${pattern.axle.fa} و کاربرد ${pattern.application.fa}. سایزهای موجود: ${sizeSummary}. مشخصات فنی و Variantها را بررسی و قیمت عمده درخواست کنید.`
      : currentLocale === "ar"
        ? `${pattern.brand} ${pattern.model} للمحور ${pattern.axle.ar} واستخدام ${pattern.application.ar}. المقاسات المتاحة: ${sizeSummary}. راجع المواصفات والخيارات واطلب سعر الجملة.`
        : `${pattern.brand} ${pattern.model} truck tire for ${pattern.axle.en} and ${pattern.application.en}. Available sizes: ${sizeSummary}. Compare technical variants and request a wholesale quote.`;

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

  const relatedPatterns =
    tirePatterns
      .filter(
        (candidate) =>
          candidate.slug !== pattern.slug &&
          (
            candidate.axleCode === pattern.axleCode ||
            candidate.applicationCode === pattern.applicationCode
          )
      )
      .sort((a, b) => {
        const aScore =
          (a.axleCode === pattern.axleCode ? 2 : 0) +
          (a.applicationCode === pattern.applicationCode ? 1 : 0);

        const bScore =
          (b.axleCode === pattern.axleCode ? 2 : 0) +
          (b.applicationCode === pattern.applicationCode ? 1 : 0);

        return bScore - aScore;
      })
      .slice(0, 3);

  const guideLinks = [
    ...(pattern.sizes.some((size) => size.includes("315/80R22.5"))
      ? [
          {
            slug: "315-80r22-5-truck-tire-guide",
            title:
              currentLocale === "fa"
                ? "راهنمای لاستیک 315/80R22.5"
                : currentLocale === "ar"
                  ? "دليل إطار 315/80R22.5"
                  : "315/80R22.5 Truck Tire Guide",
          },
        ]
      : []),
    {
      slug: "steer-drive-trailer-tire-guide",
      title:
        currentLocale === "fa"
          ? "تفاوت لاستیک فرمان، محرک و تریلر"
          : currentLocale === "ar"
            ? "الفرق بين إطارات التوجيه والدفع والمقطورة"
            : "Steer vs Drive vs Trailer Tire Guide",
    },
    {
      slug: "truck-tire-load-index-speed-rating-pr",
      title:
        currentLocale === "fa"
          ? "راهنمای PR، Load Index و Speed Rating"
          : currentLocale === "ar"
            ? "دليل PR ومؤشر الحمولة ورمز السرعة"
            : "PR, Load Index & Speed Rating Guide",
    },
    {
      slug: "long-haul-regional-mixed-service-truck-tires",
      title:
        currentLocale === "fa"
          ? "راهنمای Long-Haul، Regional و Mixed Service"
          : currentLocale === "ar"
            ? "دليل المسافات الطويلة والإقليمي والاستخدام المختلط"
            : "Long-Haul, Regional & Mixed Service Guide",
    },
  ].slice(0, 3);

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

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[12px] font-bold text-white/48"
          >
            <Link
              href={`/${currentLocale}`}
              className="transition hover:text-[#F28C28]"
            >
              {t.home}
            </Link>

            <span className="text-white/25">/</span>

            <Link
              href={`/${currentLocale}/products`}
              className="transition hover:text-[#F28C28]"
            >
              {t.products}
            </Link>

            <span className="text-white/25">/</span>

            <span className="text-white/72">
              {pattern.brand} {pattern.model}
            </span>
          </nav>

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

      {/* Related products + internal linking */}
      <section className="border-t border-black/5 bg-white py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6">

          {relatedPatterns.length > 0 && (
            <div>
              <div className="max-w-2xl">
                <h2 className="text-2xl font-black text-[#0E1B2A] md:text-3xl">
                  {t.relatedProducts}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#0E1B2A]/58">
                  {t.relatedProductsText}
                </p>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {relatedPatterns.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/${currentLocale}/products/${related.slug}`}
                    className="group rounded-2xl border border-black/7 bg-[#F7F4EE] p-3.5 transition hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:shadow-[0_12px_30px_rgba(14,27,42,0.08)]"
                  >
                    <div className="relative h-36 overflow-hidden rounded-xl bg-white">
                      <Image
                        src={related.image}
                        alt={related.alt[currentLocale]}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-3"
                      />
                    </div>

                    <div className="mt-3">
                      <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#F28C28]">
                        {related.brand}
                      </p>

                      <h3 className="mt-1 text-lg font-black text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                        {related.model}
                      </h3>

                      <p className="mt-1 text-[12px] leading-5 text-[#0E1B2A]/55">
                        {related.axle[currentLocale]} · {related.application[currentLocale]}
                      </p>

                      <p className="mt-3 text-xs font-black text-[#0E1B2A]">
                        {t.viewProduct} →
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className={relatedPatterns.length > 0 ? "mt-9 border-t border-black/6 pt-8" : ""}>
            <div className="max-w-2xl">
              <h2 className="text-2xl font-black text-[#0E1B2A] md:text-3xl">
                {t.buyingGuides}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#0E1B2A]/58">
                {t.buyingGuidesText}
              </p>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {guideLinks.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/${currentLocale}/guides/${guide.slug}`}
                  className="group rounded-2xl border border-black/7 bg-[#F7F4EE] px-4 py-4 transition hover:border-[#F28C28]/45 hover:bg-white"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#14757A]">
                    Guide
                  </p>

                  <h3 className="mt-2 text-[15px] font-black leading-6 text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                    {guide.title}
                  </h3>

                  <p className="mt-3 text-xs font-black text-[#0E1B2A]/65">
                    {t.readGuide} →
                  </p>
                </Link>
              ))}
            </div>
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

