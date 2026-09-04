import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

function getLocale(locale: string): TireLocale {
  return locale === "en" || locale === "ar"
    ? locale
    : "fa";
}

const content = {
  fa: {
    eyebrow: "برندهای لاستیک کامیون",
    title: "برندهای موجود در KD Tire",
    description:
      "برندهای لاستیک کامیون موجود برای سفارش‌های عمده را بررسی کنید و مدل‌ها، سایزها و Variantهای هر برند را مشاهده کنید.",
    brands: "برند",
    patterns: "مدل",
    variants: "Variant",
    sizes: "سایز",
    viewBrand: "مشاهده محصولات برند",
    back: "بازگشت به خانه",
  },

  en: {
    eyebrow: "Truck Tire Brands",
    title: "Brands Available at KD Tire",
    description:
      "Explore truck tire brands available for wholesale supply and review their patterns, sizes and technical variants.",
    brands: "Brands",
    patterns: "Patterns",
    variants: "Variants",
    sizes: "Sizes",
    viewBrand: "View Brand Products",
    back: "Back to Home",
  },

  ar: {
    eyebrow: "علامات إطارات الشاحنات",
    title: "العلامات المتاحة لدى KD Tire",
    description:
      "استعرض علامات إطارات الشاحنات المتاحة لطلبات الجملة وشاهد الأنماط والمقاسات والخيارات الفنية لكل علامة.",
    brands: "علامة",
    patterns: "نمط",
    variants: "خيار",
    sizes: "مقاس",
    viewBrand: "عرض منتجات العلامة",
    back: "العودة إلى الرئيسية",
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
      ? "برندهای لاستیک کامیون | KD Tire"
      : currentLocale === "ar"
        ? "علامات إطارات الشاحنات | KD Tire"
        : "Truck Tire Brands | KD Tire";

  return {
    title: {
      absolute: title,
    },

    description: t.description,

    alternates: {
      canonical: `/${currentLocale}/brands`,

      languages: {
        fa: "/fa/brands",
        en: "/en/brands",
        ar: "/ar/brands",
        "x-default": "/en/brands",
      },
    },


    openGraph: {
      type: "website",
      siteName: "KD Tire",
      title: title,
      description: t.description,
      url: `/${currentLocale}/brands`,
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
          url: "/images/hero/kd-tire-hero-bright.png",
          width: 1200,
          height: 630,
          alt: "KD Tire wholesale truck tire supply",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: title,
      description: t.description,
      images: ["/images/hero/kd-tire-hero-bright.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function BrandsPage({
  params,
}: Props) {
  const {locale} = await params;

  const currentLocale = getLocale(locale);
  const t = content[currentLocale];

  const brands = Array.from(
    new Set(
      tirePatterns.map(
        (pattern) => pattern.brand
      )
    )
  ).sort();

  const brandData = brands.map(
    (brand) => {
      const patterns =
        tirePatterns.filter(
          (pattern) =>
            pattern.brand === brand
        );

      const variants =
        patterns.reduce(
          (total, pattern) =>
            total +
            pattern.variants.length,
          0
        );

      const sizes = Array.from(
        new Set(
          patterns.flatMap(
            (pattern) =>
              pattern.sizes
          )
        )
      );

      const image =
        patterns[0]?.image || "";

      return {
        brand,
        slug:
          brand.toLowerCase(),
        patterns:
          patterns.length,
        variants,
        sizes,
        image,
      };
    }
  );

  const totalPatterns = brandData.reduce(
    (total, brand) => total + brand.patterns,
    0
  );

  const totalVariants = brandData.reduce(
    (total, brand) => total + brand.variants,
    0
  );

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-14 pt-32 text-white md:pb-16 md:pt-36">

        <div className="absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-[#14757A]/20 blur-[120px]" />

        <div className="absolute -bottom-56 left-0 h-[420px] w-[420px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white/65 transition hover:text-[#F28C28]"
          >
            ← {t.back}
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">

            <div>
              <p className="text-sm font-black tracking-[0.15em] text-[#F28C28]">
                {t.eyebrow}
              </p>

              <h1 className="mt-3 max-w-5xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                {t.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-white/75 md:text-lg md:leading-8">
                {t.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <p className="text-2xl font-black text-[#F28C28]">
                  {brandData.length}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.brands}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <p className="text-2xl font-black text-[#F28C28]">
                  {totalPatterns}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.patterns}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <p className="text-2xl font-black text-[#F28C28]">
                  {totalVariants}
                </p>
                <p className="mt-1 text-xs font-bold text-white/70">
                  {t.variants}
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* BRANDS */}
      <section className="py-14 md:py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {brandData.map(
              (brand) => (
                <article
                  key={brand.brand}
                  className="group overflow-hidden rounded-[30px] border border-black/5 bg-white shadow-[0_18px_60px_rgba(14,27,42,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_80px_rgba(14,27,42,0.14)]"
                >

                  <Link
                    href={`/${currentLocale}/brands/${brand.slug}`}
                    className="relative block h-[320px] overflow-hidden bg-gradient-to-b from-[#1A2A38] to-[#0E171F]"
                  >

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

                    {brand.image && (
                      <Image
                        src={brand.image}
                        alt={`${brand.brand} truck tires`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-10 transition duration-500 group-hover:scale-110"
                      />
                    )}

                  </Link>

                  <div className="p-8">

                    <p className="text-xs font-black tracking-[0.18em] text-[#14757A]">
                      TRUCK TIRE BRAND
                    </p>

                    <h2 className="mt-2 text-4xl font-black">
                      {brand.brand}
                    </h2>

                    <div className="mt-7 grid grid-cols-3 gap-3">

                      <div className="rounded-xl bg-[#F7F4EE] p-4 text-center">

                        <p className="text-xl font-black">
                          {brand.patterns}
                        </p>

                        <p className="mt-1 text-xs text-[#52606D]">
                          {t.patterns}
                        </p>

                      </div>

                      <div className="rounded-xl bg-[#F7F4EE] p-4 text-center">

                        <p className="text-xl font-black">
                          {brand.variants}
                        </p>

                        <p className="mt-1 text-xs text-[#52606D]">
                          {t.variants}
                        </p>

                      </div>

                      <div className="rounded-xl bg-[#F7F4EE] p-4 text-center">

                        <p className="text-xl font-black">
                          {brand.sizes.length}
                        </p>

                        <p className="mt-1 text-xs text-[#52606D]">
                          {t.sizes}
                        </p>

                      </div>

                    </div>

                    <div
                      dir="ltr"
                      className="mt-6 flex flex-wrap gap-2"
                    >

                      {brand.sizes
                        .slice(0, 5)
                        .map(
                          (size) => (
                            <span
                              key={size}
                              className="rounded-lg border border-[#0E1B2A]/10 px-3 py-2 text-xs font-black"
                            >
                              {size}
                            </span>
                          )
                        )}

                    </div>

                    <Link
                      href={`/${currentLocale}/brands/${brand.slug}`}
                      className="mt-7 flex min-h-[56px] items-center justify-center rounded-xl bg-[#0E1B2A] px-5 text-center font-black text-white transition hover:-translate-y-0.5 hover:bg-[#172B40]"
                    >
                      {t.viewBrand}
                    </Link>

                  </div>

                </article>
              )
            )}

          </div>

        </div>

      </section>

      <Footer locale={currentLocale} />
    </main>
  );
}