import type {Metadata} from "next";
import Link from "next/link";
import {Suspense} from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CrawlPriorityLinks from "@/components/CrawlPriorityLinks";
import ProductCatalog from "@/components/ProductCatalog";

import {
  getBaseSize,
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
  }>;

  searchParams?: Promise<
    Record<
      string,
      string | string[] | undefined
    >
  >;
};

function getLocale(
  locale: string
): TireLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

const content = {
  fa: {
    eyebrow:
      "کاتالوگ محصولات",

    title:
      "انتخاب حرفه‌ای لاستیک کامیون",

    description:
      "مدل‌های لاستیک را بر اساس برند، سایز، محور، نوع کاربری، PR، Load Index و Speed Rating فیلتر کنید و Variant دقیق مورد نیاز خود را پیدا کنید.",

    back:
      "بازگشت به خانه",

    patterns:
      "مدل",

    variants:
      "Variant فنی",

    brands:
      "برند",

    sizes:
      "سایز اصلی",

    seoTitle:
      "راهنمای انتخاب برای سفارش عمده",

    seoText:
      "برای انتخاب دقیق‌تر، علاوه بر فیلتر کاتالوگ می‌توانید راهنماهای فنی را بررسی کنید یا مستقیماً وارد فرایند درخواست قیمت عمده شوید.",

    guide:
      "راهنماهای فنی",

    wholesale:
      "فروش عمده",

    quote:
      "درخواست قیمت",
  },

  en: {
    eyebrow:
      "Product Catalogue",

    title:
      "Professional Truck Tire Selection",

    description:
      "Filter truck tire patterns by brand, size, axle, application, PR, load index and speed rating to find the exact technical variant required for your operation.",

    back:
      "Back to Home",

    patterns:
      "Patterns",

    variants:
      "Technical Variants",

    brands:
      "Brands",

    sizes:
      "Core Sizes",

    seoTitle:
      "Resources for Wholesale Tire Selection",

    seoText:
      "Use the catalogue filters together with our technical buying guides, wholesale information and quote workflow to narrow down the right truck tire specification.",

    guide:
      "Technical Guides",

    wholesale:
      "Wholesale Supply",

    quote:
      "Request a Quote",
  },

  ar: {
    eyebrow:
      "كتالوج المنتجات",

    title:
      "اختيار احترافي لإطارات الشاحنات",

    description:
      "قم بتصفية الإطارات حسب العلامة والمقاس والمحور والاستخدام وPR ومؤشر الحمولة ورمز السرعة للوصول إلى الخيار الفني المناسب.",

    back:
      "العودة إلى الرئيسية",

    patterns:
      "نمط",

    variants:
      "خيار فني",

    brands:
      "علامات",

    sizes:
      "مقاسات رئيسية",

    seoTitle:
      "موارد لاختيار الإطارات بالجملة",

    seoText:
      "استخدم فلاتر الكتالوج مع الأدلة الفنية ومعلومات التوريد بالجملة ومسار طلب السعر للوصول إلى المواصفات المناسبة.",

    guide:
      "الأدلة الفنية",

    wholesale:
      "التوريد بالجملة",

    quote:
      "طلب السعر",
  },
};

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const {locale} = await params;

  const query =
    searchParams
      ? await searchParams
      : {};

  const hasFilters =
    Object.keys(query).length > 0;

  const currentLocale =
    getLocale(locale);

  const t =
    content[currentLocale];

  const title =
    currentLocale === "fa"
      ? "کاتالوگ لاستیک کامیون و تایر سنگین | RAHVAR TIRE"
      : currentLocale === "ar"
        ? "كتالوج إطارات الشاحنات والإطارات التجارية | RAHVAR TIRE"
        : "Wholesale Truck Tire Catalogue & Commercial Tires | RAHVAR TIRE";

  return {
    title: {
      absolute: title,
    },

    description:
      t.description,

    alternates: {
      canonical:
        `/${currentLocale}/products`,

      languages: {
        fa:
          "/fa/products",

        en:
          "/en/products",

        ar:
          "/ar/products",

        "x-default":
          "/en/products",
      },
    },


    openGraph: {
      type: "website",
      siteName: "RAHVAR TIRE",
      title: title,
      description: t.description,
      url: `/${currentLocale}/products`,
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
      description: t.description,
      images: ["/images/hero/rahvar-merged-hero.png"],
    },
    robots: {
      index: !hasFilters,
      follow: true,
      googleBot: {
        index: !hasFilters,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function ProductsPage({
  params,
}: Props) {
  const {locale} = await params;

  const currentLocale =
    getLocale(locale);

  const t =
    content[currentLocale];

  const catalogPatterns =
    tirePatterns.map(
      (pattern) => ({
        slug:
          pattern.slug,

        brand:
          pattern.brand,

        model:
          pattern.model,

        pattern:
          pattern.pattern,

        axleCode:
          pattern.axleCode,

        axle:
          pattern.axle[
            currentLocale
          ],

        applicationCode:
          pattern.applicationCode,

        application:
          pattern.application[
            currentLocale
          ],

        image:
          pattern.image,

        alt:
          pattern.alt[
            currentLocale
          ],

        sizes:
          pattern.sizes,

        prs:
          pattern.prs,

        variantCount:
          pattern.variants.length,

        variants:
          pattern.variants.map(
            (variant) => ({
              slug:
                variant.slug,

              size:
                variant.size,

              baseSize:
                getBaseSize(
                  variant.size
                ),

              pr:
                variant.pr,

              loadIndex:
                variant.technical
                  .loadIndex,

              speedRating:
                variant.technical
                  .speedRating,

              rim:
                variant.technical
                  .rim,

              treadDepthMm:
                variant.technical
                  .treadDepthMm,
            })
          ),
      })
    );

  const totalVariants =
    tirePatterns.reduce(
      (
        total,
        pattern
      ) =>
        total +
        pattern.variants.length,
      0
    );

  const totalBrands =
    new Set(
      tirePatterns.map(
        (pattern) =>
          pattern.brand
      )
    ).size;

  const totalSizes =
    new Set(
      tirePatterns.flatMap(
        (pattern) =>
          pattern.sizes
      )
    ).size;

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-8 pt-[88px] text-white md:pb-10 md:pt-24">

        <div className="absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-[#14757A]/20 blur-[120px]" />

        <div className="absolute -bottom-56 left-0 h-[420px] w-[420px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white/65 transition hover:text-[#F28C28]"
          >
            ← {t.back}
          </Link>

          <div className="mt-3 grid gap-5 lg:grid-cols-[minmax(0,1fr)_310px] lg:items-end">

            <div>
              <p className="text-sm font-black tracking-[0.15em] text-[#F28C28]">
                {t.eyebrow}
              </p>

              <h1 className="mt-2 max-w-5xl text-4xl font-black leading-tight sm:text-5xl md:text-[52px]">
                {t.title}
              </h1>

              <p className="mt-2.5 max-w-3xl text-base leading-7 text-white/75 md:text-[16px] md:leading-7">
                {t.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">

              <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                <p className="text-2xl font-black text-[#F28C28]">
                  {tirePatterns.length}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.patterns}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                <p className="text-2xl font-black text-[#F28C28]">
                  {totalVariants}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.variants}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                <p className="text-2xl font-black text-[#F28C28]">
                  {totalBrands}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.brands}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                <p className="text-2xl font-black text-[#F28C28]">
                  {totalSizes}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.sizes}
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      <Suspense
        fallback={
          <section className="bg-[#F7F4EE] py-16 md:py-20">

            <div className="mx-auto max-w-7xl px-6">

              <div className="h-[300px] animate-pulse rounded-[30px] bg-white" />

            </div>

          </section>
        }
      >
        <ProductCatalog
          locale={
            currentLocale
          }
          patterns={
            catalogPatterns
          }
        />
      </Suspense>

      <section className="border-t border-black/5 bg-white py-7 md:py-9">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-black/6 bg-[#F7F4EE] px-5 py-5 md:flex md:items-center md:justify-between md:gap-8 md:px-6">

            <div className="max-w-2xl">
              <h2 className="text-xl font-black text-[#0E1B2A] md:text-2xl">
                {t.seoTitle}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#0E1B2A]/58">
                {t.seoText}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5 md:mt-0 md:justify-end">
              <Link
                href={`/${currentLocale}/guides`}
                className="rounded-lg border border-[#0E1B2A]/12 bg-white px-4 py-2.5 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.guide}
              </Link>

              <Link
                href={`/${currentLocale}/wholesale`}
                className="rounded-lg border border-[#0E1B2A]/12 bg-white px-4 py-2.5 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.wholesale}
              </Link>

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

      <CrawlPriorityLinks
        locale={currentLocale}
        context="products"
      />

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}