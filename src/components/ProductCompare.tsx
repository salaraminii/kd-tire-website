"use client";

import {
  useMemo,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import type {
  TireLocale,
} from "@/data/tires";

type CompareVariant = {
  slug: string;
  size: string;
  baseSize: string;
  pr: string;

  loadIndex: string | null;
  speedRating: string | null;
  rim: string | null;

  treadDepthMm:
    | number
    | null;

  sectionWidthMm:
    | number
    | null;

  overallDiameterMm:
    | number
    | null;
};

type ComparePattern = {
  slug: string;

  brand: string;
  model: string;

  image: string;
  alt: string;

  axle: string;
  application: string;

  sizes: string[];

  variants:
    CompareVariant[];
};

type Props = {
  locale: TireLocale;
  patterns: ComparePattern[];
};

const text = {
  fa: {
    title:
      "مقایسه محصولات",

    description:
      "Patternهای انتخاب‌شده را کنار هم بررسی کنید و Variantهای آن‌ها را براساس سایز مقایسه کنید.",

    selectSize:
      "سایز مقایسه",

    allSizes:
      "همه سایزها",

    axle:
      "محور",

    application:
      "کاربرد",

    sizes:
      "سایزهای موجود",

    variants:
      "Variant",

    load:
      "Load Index",

    speed:
      "Speed",

    rim:
      "Rim",

    tread:
      "Tread Depth",

    width:
      "Section Width",

    diameter:
      "Overall Diameter",

    view:
      "مشاهده محصول",

    noVariant:
      "برای این سایز Variant موجود نیست",

    addProducts:
      "بازگشت به کاتالوگ",

    selectedProducts:
      "محصول انتخاب شده",
  },

  en: {
    title:
      "Product Comparison",

    description:
      "Compare selected tire patterns side by side and review their technical variants by size.",

    selectSize:
      "Comparison Size",

    allSizes:
      "All Sizes",

    axle:
      "Axle",

    application:
      "Application",

    sizes:
      "Available Sizes",

    variants:
      "Variants",

    load:
      "Load Index",

    speed:
      "Speed",

    rim:
      "Rim",

    tread:
      "Tread Depth",

    width:
      "Section Width",

    diameter:
      "Overall Diameter",

    view:
      "View Product",

    noVariant:
      "No variant available for this size",

    addProducts:
      "Back to Catalogue",

    selectedProducts:
      "Selected Products",
  },

  ar: {
    title:
      "مقارنة المنتجات",

    description:
      "قارن أنماط الإطارات المحددة جنبًا إلى جنب واستعرض الخيارات الفنية حسب المقاس.",

    selectSize:
      "مقاس المقارنة",

    allSizes:
      "جميع المقاسات",

    axle:
      "المحور",

    application:
      "الاستخدام",

    sizes:
      "المقاسات المتاحة",

    variants:
      "خيارات",

    load:
      "Load Index",

    speed:
      "Speed",

    rim:
      "Rim",

    tread:
      "Tread Depth",

    width:
      "Section Width",

    diameter:
      "Overall Diameter",

    view:
      "عرض المنتج",

    noVariant:
      "لا يوجد خيار بهذا المقاس",

    addProducts:
      "العودة إلى الكتالوج",

    selectedProducts:
      "المنتجات المحددة",
  },
};

function naturalSort(
  a: string,
  b: string
) {
  return a.localeCompare(
    b,
    undefined,
    {
      numeric: true,
      sensitivity: "base",
    }
  );
}

export default function ProductCompare({
  locale,
  patterns,
}: Props) {
  const t =
    text[locale];

  const sizes =
    useMemo(
      () =>
        Array.from(
          new Set(
            patterns.flatMap(
              (pattern) =>
                pattern.variants.map(
                  (variant) =>
                    variant.baseSize
                )
            )
          )
        ).sort(naturalSort),
      [patterns]
    );

  const [
    selectedSize,
    setSelectedSize,
  ] = useState(
    sizes[0] || "all"
  );

  function matchingVariants(
    pattern: ComparePattern
  ) {
    if (
      selectedSize === "all"
    ) {
      return pattern.variants;
    }

    return pattern.variants.filter(
      (variant) =>
        variant.baseSize ===
        selectedSize
    );
  }

  return (
    <section className="bg-[#F7F4EE] py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            <p className="text-sm font-black text-[#14757A]">
              KD TIRE
            </p>

            <h1 className="mt-3 text-4xl font-black md:text-6xl">
              {t.title}
            </h1>

            <p className="mt-5 text-lg leading-8 text-[#6F7782]">
              {t.description}
            </p>

          </div>

          <div className="w-full lg:max-w-[320px]">

            <label className="text-sm font-black">
              {t.selectSize}

              <select
                value={
                  selectedSize
                }
                onChange={(
                  event
                ) =>
                  setSelectedSize(
                    event.target.value
                  )
                }
                dir="ltr"
                className="mt-2 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-4 py-3.5 font-black outline-none focus:border-[#F28C28]"
              >
                <option value="all">
                  {t.allSizes}
                </option>

                {sizes.map(
                  (size) => (
                    <option
                      key={size}
                      value={size}
                    >
                      {size}
                    </option>
                  )
                )}
              </select>

            </label>

          </div>

        </div>

        <div className="mt-10 flex items-center justify-between gap-5 rounded-2xl bg-white p-5">

          <p className="font-black">
            {patterns.length}{" "}
            {t.selectedProducts}
          </p>

          <Link
            href={`/${locale}/products`}
            className="rounded-xl bg-[#0E1B2A] px-5 py-3 text-sm font-black text-white"
          >
            {t.addProducts}
          </Link>

        </div>

        <div
          className={`mt-8 grid gap-6 ${
            patterns.length === 2
              ? "lg:grid-cols-2"
              : "lg:grid-cols-3"
          }`}
        >

          {patterns.map(
            (pattern) => (
              <article
                key={
                  pattern.slug
                }
                className="overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_18px_60px_rgba(14,27,42,0.08)]"
              >

                <div className="relative h-[320px] bg-gradient-to-b from-[#1A2A38] to-[#0D161E]">

                  <Image
                    src={
                      pattern.image
                    }
                    alt={
                      pattern.alt
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-contain p-8"
                  />

                </div>

                <div className="p-7">

                  <p className="text-sm font-black text-[#14757A]">
                    {pattern.brand}
                  </p>

                  <h2 className="mt-1 text-3xl font-black">
                    {pattern.model}
                  </h2>

                  <div className="mt-6 space-y-3">

                    <InfoRow
                      label={t.axle}
                      value={
                        pattern.axle
                      }
                    />

                    <InfoRow
                      label={
                        t.application
                      }
                      value={
                        pattern.application
                      }
                    />

                  </div>

                  <div className="mt-6">

                    <p className="text-xs font-bold text-[#6F7782]">
                      {t.sizes}
                    </p>

                    <div
                      dir="ltr"
                      className="mt-3 flex flex-wrap gap-2"
                    >

                      {pattern.sizes.map(
                        (size) => (
                          <span
                            key={size}
                            className={`rounded-lg px-3 py-2 text-xs font-black ${
                              selectedSize ===
                              size
                                ? "bg-[#F28C28]"
                                : "bg-[#F7F4EE]"
                            }`}
                          >
                            {size}
                          </span>
                        )
                      )}

                    </div>

                  </div>

                  <Link
                    href={`/${locale}/products/${pattern.slug}`}
                    className="mt-7 flex min-h-[54px] items-center justify-center rounded-xl bg-[#0E1B2A] px-5 font-black text-white"
                  >
                    {t.view}
                  </Link>

                </div>

              </article>
            )
          )}

        </div>

        <div className="mt-12">

          <div
            className={`grid gap-6 ${
              patterns.length === 2
                ? "lg:grid-cols-2"
                : "lg:grid-cols-3"
            }`}
          >

            {patterns.map(
              (pattern) => {
                const variants =
                  matchingVariants(
                    pattern
                  );

                return (
                  <section
                    key={
                      pattern.slug
                    }
                    className="rounded-[28px] border border-black/5 bg-white p-6"
                  >

                    <div className="flex items-center justify-between gap-4 border-b border-black/5 pb-5">

                      <div>

                        <p className="text-xs font-black text-[#14757A]">
                          {pattern.brand}
                        </p>

                        <h3 className="mt-1 text-2xl font-black">
                          {pattern.model}
                        </h3>

                      </div>

                      <span className="rounded-full bg-[#F7F4EE] px-3 py-2 text-xs font-black">
                        {variants.length}{" "}
                        {t.variants}
                      </span>

                    </div>

                    {variants.length ===
                    0 ? (
                      <div className="py-16 text-center text-[#6F7782]">
                        {t.noVariant}
                      </div>
                    ) : (
                      <div className="mt-5 space-y-5">

                        {variants.map(
                          (
                            variant
                          ) => (
                            <div
                              key={
                                variant.slug
                              }
                              className="rounded-[20px] border border-[#0E1B2A]/10 bg-[#F7F4EE] p-5"
                            >

                              <div>

                                <p
                                  dir="ltr"
                                  className="text-left text-lg font-black"
                                >
                                  {
                                    variant.size
                                  }
                                </p>

                                <p className="mt-1 text-sm font-black text-[#14757A]">
                                  {
                                    variant.pr
                                  }
                                </p>

                              </div>

                              <div className="mt-5 space-y-3 border-t border-black/5 pt-5">

                                <TechnicalRow
                                  label={t.load}
                                  value={
                                    variant.loadIndex
                                  }
                                />

                                <TechnicalRow
                                  label={t.speed}
                                  value={
                                    variant.speedRating
                                  }
                                />

                                <TechnicalRow
                                  label={t.rim}
                                  value={
                                    variant.rim
                                  }
                                />

                                <TechnicalRow
                                  label={t.tread}
                                  value={
                                    variant.treadDepthMm !==
                                    null
                                      ? `${variant.treadDepthMm} mm`
                                      : null
                                  }
                                />

                                <TechnicalRow
                                  label={t.width}
                                  value={
                                    variant.sectionWidthMm !==
                                    null
                                      ? `${variant.sectionWidthMm} mm`
                                      : null
                                  }
                                />

                                <TechnicalRow
                                  label={t.diameter}
                                  value={
                                    variant.overallDiameterMm !==
                                    null
                                      ? `${variant.overallDiameterMm} mm`
                                      : null
                                  }
                                />

                              </div>

                            </div>
                          )
                        )}

                      </div>
                    )}

                  </section>
                );
              }
            )}

          </div>

        </div>

      </div>

    </section>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between gap-5 rounded-xl bg-[#F7F4EE] px-4 py-3">

      <span className="text-sm text-[#6F7782]">
        {label}
      </span>

      <strong className="text-end text-sm">
        {value}
      </strong>

    </div>
  );
}

function TechnicalRow({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="flex items-center justify-between gap-5">

      <span className="text-xs text-[#6F7782]">
        {label}
      </span>

      <strong
        dir="ltr"
        className="text-right text-sm"
      >
        {value || "—"}
      </strong>

    </div>
  );
}