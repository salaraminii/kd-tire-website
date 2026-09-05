import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
    brand: string;
  }>;
};

function getLocale(
  locale: string
): TireLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

function getBrandName(
  slug: string
) {
  const brands =
    Array.from(
      new Set(
        tirePatterns.map(
          (pattern) =>
            pattern.brand
        )
      )
    );

  return brands.find(
    (brand) =>
      brand.toLowerCase() ===
      slug.toLowerCase()
  );
}

const content = {
  fa: {
    back: "همه برندها",
    eyebrow: "برند لاستیک کامیون",
    models: "مدل",
    variants: "Variant",
    sizes: "سایز",
    applications: "کاربرد",
    availableSizes: "سایزهای موجود",
    availablePr: "PRهای موجود",
    viewProduct: "مشاهده مشخصات",
    filterProducts: "مشاهده در کاتالوگ",
    wholesale: "استعلام و سفارش عمده",
    description:
      "مدل‌ها و Variantهای موجود این برند را برای سفارش‌های عمده بررسی کنید.",
  },

  en: {
    back: "All Brands",
    eyebrow: "Truck Tire Brand",
    models: "Patterns",
    variants: "Variants",
    sizes: "Sizes",
    applications: "Applications",
    availableSizes: "Available Sizes",
    availablePr: "Available PR",
    viewProduct: "View Specifications",
    filterProducts: "View in Catalogue",
    wholesale: "Wholesale Inquiry",
    description:
      "Explore available patterns and technical variants from this brand for wholesale supply.",
  },

  ar: {
    back: "جميع العلامات",
    eyebrow: "علامة إطارات الشاحنات",
    models: "أنماط",
    variants: "خيارات",
    sizes: "مقاسات",
    applications: "استخدامات",
    availableSizes: "المقاسات المتاحة",
    availablePr: "PR المتاح",
    viewProduct: "عرض المواصفات",
    filterProducts: "عرض في الكتالوج",
    wholesale: "طلب بالجملة",
    description:
      "استعرض الأنماط والخيارات الفنية المتاحة من هذه العلامة لطلبات الجملة.",
  },
};

export function generateStaticParams() {
  const brands = Array.from(
    new Set(
      tirePatterns.map(
        (pattern) =>
          pattern.brand.toLowerCase()
      )
    )
  );

  return ["fa", "en", "ar"].flatMap(
    (locale) =>
      brands.map(
        (brand) => ({
          locale,
          brand,
        })
      )
  );
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {locale, brand} =
    await params;

  const currentLocale =
    getLocale(locale);

  const brandName =
    getBrandName(brand);

  if (!brandName) {
    return {
      title:
        "Brand Not Found | RAHVAR TIRE",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    currentLocale === "fa"
      ? `مدل‌ها، سایزها و مشخصات لاستیک کامیون ${brandName} را برای فروش و سفارش عمده در RAHVAR TIRE بررسی کنید.`
      : currentLocale === "ar"
        ? `استعرض موديلات ومقاسات ومواصفات إطارات الشاحنات ${brandName} لطلبات الجملة عبر RAHVAR TIRE.`
        : `Explore ${brandName} truck tire patterns, sizes and technical variants available for wholesale supply through RAHVAR TIRE.`;

  const title =
    currentLocale === "fa"
      ? `لاستیک کامیون ${brandName} | RAHVAR TIRE`
      : currentLocale === "ar"
        ? `إطارات الشاحنات ${brandName} | RAHVAR TIRE`
        : `${brandName} Truck Tires | RAHVAR TIRE`;

  const normalizedBrand =
    brandName.toLowerCase();

  return {
    title: {
      absolute: title,
    },

    description,

    alternates: {
      canonical:
        `/${currentLocale}/brands/${normalizedBrand}`,

      languages: {
        fa:
          `/fa/brands/${normalizedBrand}`,

        en:
          `/en/brands/${normalizedBrand}`,

        ar:
          `/ar/brands/${normalizedBrand}`,

        "x-default":
          `/en/brands/${normalizedBrand}`,
      },
    },

    openGraph: {
      type: "website",
      siteName: "RAHVAR TIRE",
      title,
      description,
      url:
        `/${currentLocale}/brands/${normalizedBrand}`,
      locale:
        currentLocale === "fa"
          ? "fa_IR"
          : currentLocale === "ar"
            ? "ar"
            : "en_US",
      images: [
        {
          url:
            "/images/hero/kd-tire-hero-bright.png",
          width: 1200,
          height: 630,
          alt:
            `${brandName} truck tires at RAHVAR TIRE`,
        },
      ],
    },

    twitter: {
      card:
        "summary_large_image",
      title,
      description,
      images: [
        "/images/hero/kd-tire-hero-bright.png",
      ],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function BrandPage({
  params,
}: Props) {
  const {locale, brand} =
    await params;

  const currentLocale =
    getLocale(locale);

  const t =
    content[currentLocale];

  const brandName =
    getBrandName(brand);

  if (!brandName) {
    notFound();
  }

  const patterns =
    tirePatterns.filter(
      (pattern) =>
        pattern.brand ===
        brandName
    );

  const totalVariants =
    patterns.reduce(
      (total, pattern) =>
        total +
        pattern.variants.length,
      0
    );

  const sizes =
    Array.from(
      new Set(
        patterns.flatMap(
          (pattern) =>
            pattern.sizes
        )
      )
    );

  const applications =
    Array.from(
      new Map(
        patterns.map(
          (pattern) => [
            pattern.applicationCode,
            pattern.application[
              currentLocale
            ],
          ]
        )
      ).values()
    );

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-24 pt-40 text-white">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#14757A]/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <Link
            href={`/${currentLocale}/brands`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white/50 transition hover:text-[#F28C28]"
          >
            ← {t.back}
          </Link>

          <p className="mt-10 text-sm font-black tracking-[0.15em] text-[#F28C28]">
            {t.eyebrow}
          </p>

          <h1 className="mt-4 text-6xl font-black md:text-8xl">
            {brandName}
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">
            {t.description}
          </p>

          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">

            <Stat
              value={patterns.length}
              label={t.models}
            />

            <Stat
              value={totalVariants}
              label={t.variants}
            />

            <Stat
              value={sizes.length}
              label={t.sizes}
            />

            <Stat
              value={applications.length}
              label={t.applications}
            />

          </div>

          <div className="mt-9 flex flex-wrap gap-3">

            <Link
              href={`/${currentLocale}/products?brand=${encodeURIComponent(
                brandName
              )}`}
              className="rounded-xl bg-[#F28C28] px-6 py-4 font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
            >
              {t.filterProducts}
            </Link>

            <Link
              href={`/${currentLocale}/contact?brand=${encodeURIComponent(
                brandName
              )}`}
              className="rounded-xl border border-white/20 px-6 py-4 font-black text-white transition hover:bg-white/10"
            >
              {t.wholesale}
            </Link>

          </div>

        </div>
      </section>

      {/* SIZE SUMMARY */}
      <section className="border-b border-black/5 bg-white py-12">

        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-black text-[#14757A]">
            {t.availableSizes}
          </p>

          <div
            className="mt-5 flex flex-wrap gap-3"
            dir="ltr"
          >

            {sizes.map(
              (size) => (
                <Link
                  key={size}
                  href={`/${currentLocale}/products?brand=${encodeURIComponent(
                    brandName
                  )}&size=${encodeURIComponent(
                    size
                  )}`}
                  className="rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-5 py-3 font-black transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
                >
                  {size}
                </Link>
              )
            )}

          </div>

        </div>

      </section>

      {/* PATTERNS */}
      <section className="py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {patterns.map(
              (pattern) => (
                <article
                  key={pattern.slug}
                  className="group overflow-hidden rounded-[30px] border border-black/5 bg-white shadow-[0_18px_60px_rgba(14,27,42,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_80px_rgba(14,27,42,0.14)]"
                >

                  <Link
                    href={`/${currentLocale}/products/${pattern.slug}`}
                    className="relative block h-[380px] overflow-hidden bg-gradient-to-b from-[#1A2A38] to-[#0E171F]"
                  >

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

                    <Image
                      src={pattern.image}
                      alt={
                        pattern.alt[
                          currentLocale
                        ]
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-8 transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute right-5 top-5 rounded-full bg-[#F28C28] px-4 py-2 text-xs font-black text-[#0E1B2A]">
                      {
                        pattern.axle[
                          currentLocale
                        ]
                      }
                    </span>

                  </Link>

                  <div className="p-8">

                    <p className="text-sm font-black text-[#14757A]">
                      {brandName}
                    </p>

                    <Link
                      href={`/${currentLocale}/products/${pattern.slug}`}
                    >
                      <h2 className="mt-1 text-3xl font-black transition hover:text-[#14757A]">
                        {pattern.model}
                      </h2>
                    </Link>

                    <p className="mt-3 leading-7 text-[#6F7782]">
                      {
                        pattern.application[
                          currentLocale
                        ]
                      }
                    </p>

                    <div className="mt-6">

                      <p className="text-xs font-bold text-[#6F7782]">
                        {t.availableSizes}
                      </p>

                      <div
                        className="mt-2 flex flex-wrap gap-2"
                        dir="ltr"
                      >

                        {pattern.sizes.map(
                          (size) => (
                            <span
                              key={size}
                              className="rounded-lg bg-[#F7F4EE] px-3 py-2 text-xs font-black"
                            >
                              {size}
                            </span>
                          )
                        )}

                      </div>

                    </div>

                    <div className="mt-6">

                      <p className="text-xs font-bold text-[#6F7782]">
                        {t.availablePr}
                      </p>

                      <p
                        dir="ltr"
                        className="mt-2 font-black"
                      >
                        {pattern.prs.join(
                          " / "
                        )}
                      </p>

                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-5">

                      <span className="text-sm text-[#6F7782]">
                        <strong className="text-[#0E1B2A]">
                          {
                            pattern.variants
                              .length
                          }
                        </strong>{" "}
                        {t.variants}
                      </span>

                    </div>

                    <Link
                      href={`/${currentLocale}/products/${pattern.slug}`}
                      className="mt-6 flex min-h-[56px] items-center justify-center rounded-xl bg-[#0E1B2A] px-5 text-center font-black text-white transition hover:-translate-y-0.5 hover:bg-[#172B40]"
                    >
                      {t.viewProduct}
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

function Stat({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">

      <p className="text-2xl font-black text-[#F28C28]">
        {value}
      </p>

      <p className="mt-1 text-xs font-bold text-white/45">
        {label}
      </p>

    </div>
  );
}