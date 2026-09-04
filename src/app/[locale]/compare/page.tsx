import type {
  Metadata,
} from "next";

import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCompare from "@/components/ProductCompare";

import {
  getBaseSize,
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    products?: string;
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

export const metadata:
  Metadata = {
  title:
    "Compare Truck Tires | KD Tire",

  description:
    "Compare truck tire patterns and technical variants side by side.",

  robots: {
    index: false,
    follow: true,
  },
};

const text = {
  fa: {
    back:
      "بازگشت به کاتالوگ",

    emptyTitle:
      "برای مقایسه حداقل دو محصول انتخاب کنید",

    emptyText:
      "از کاتالوگ محصولات، ۲ یا ۳ Pattern را انتخاب کنید و سپس وارد صفحه مقایسه شوید.",

    catalogue:
      "رفتن به کاتالوگ",
  },

  en: {
    back:
      "Back to Catalogue",

    emptyTitle:
      "Select at least two products to compare",

    emptyText:
      "Choose 2 or 3 patterns from the product catalogue and open the comparison page.",

    catalogue:
      "Open Catalogue",
  },

  ar: {
    back:
      "العودة إلى الكتالوج",

    emptyTitle:
      "اختر منتجين على الأقل للمقارنة",

    emptyText:
      "اختر نمطين أو ثلاثة من كتالوج المنتجات ثم افتح صفحة المقارنة.",

    catalogue:
      "فتح الكتالوج",
  },
};

export default async function ComparePage({
  params,
  searchParams,
}: Props) {
  const {locale} =
    await params;

  const query =
    await searchParams;

  const currentLocale =
    getLocale(locale);

  const t =
    text[currentLocale];

  const requestedSlugs =
    (query.products || "")
      .split(",")
      .map(
        (slug) =>
          slug.trim()
      )
      .filter(Boolean)
      .slice(0, 3);

  const selectedPatterns =
    requestedSlugs
      .map((slug) =>
        tirePatterns.find(
          (pattern) =>
            pattern.slug ===
            slug
        )
      )
      .filter(
        (
          pattern
        ): pattern is NonNullable<
          typeof pattern
        > =>
          Boolean(pattern)
      );

  const comparePatterns =
    selectedPatterns.map(
      (pattern) => ({
        slug:
          pattern.slug,

        brand:
          pattern.brand,

        model:
          pattern.model,

        image:
          pattern.image,

        alt:
          pattern.alt[
            currentLocale
          ],

        axle:
          pattern.axle[
            currentLocale
          ],

        application:
          pattern.application[
            currentLocale
          ],

        sizes:
          pattern.sizes,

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

              sectionWidthMm:
                variant.technical
                  .sectionWidthMm,

              overallDiameterMm:
                variant.technical
                  .overallDiameterMm,
            })
          ),
      })
    );

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <Header />

      <section className="bg-[#0E1B2A] pb-14 pt-36 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <Link
            href={`/${currentLocale}/products`}
            className="text-sm font-black text-white/50 transition hover:text-[#F28C28]"
          >
            ← {t.back}
          </Link>

        </div>

      </section>

      {comparePatterns.length >=
      2 ? (
        <ProductCompare
          locale={
            currentLocale
          }
          patterns={
            comparePatterns
          }
        />
      ) : (
        <section className="py-28">

          <div className="mx-auto max-w-3xl px-6 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
              ⇄
            </div>

            <h1 className="mt-7 text-4xl font-black">
              {
                t.emptyTitle
              }
            </h1>

            <p className="mt-5 text-lg leading-8 text-[#6F7782]">
              {
                t.emptyText
              }
            </p>

            <Link
              href={`/${currentLocale}/products`}
              className="mt-8 inline-flex rounded-xl bg-[#F28C28] px-7 py-4 font-black text-[#0E1B2A]"
            >
              {
                t.catalogue
              }
            </Link>

          </div>

        </section>
      )}

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}