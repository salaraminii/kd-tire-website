"use client";

import {
  useEffect,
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

    commonSizesOnly:
      "فقط سایز مشترک بین همه مدل‌های انتخاب‌شده",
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

    commonSizesOnly:
      "Only sizes shared by all selected models",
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

    commonSizesOnly:
      "فقط المقاسات المشتركة بين جميع النماذج المحددة",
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
    useMemo(() => {
      if (patterns.length === 0) {
        return [];
      }

      const sizeSets =
        patterns.map(
          (pattern) =>
            new Set(
              pattern.variants.map(
                (variant) =>
                  variant.baseSize
              )
            )
        );

      const firstSizes =
        Array.from(
          sizeSets[0]
        );

      return firstSizes
        .filter((size) =>
          sizeSets.every(
            (set) =>
              set.has(size)
          )
        )
        .sort(naturalSort);
    }, [patterns]);

  const [
    selectedSize,
    setSelectedSize,
  ] = useState("all");

  useEffect(() => {
    if (
      selectedSize !== "all" &&
      !sizes.includes(
        selectedSize
      )
    ) {
      setSelectedSize(
        "all"
      );
    }
  }, [
    selectedSize,
    sizes,
  ]);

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
    <section className="bg-[#F7F4EE] py-4 md:py-5">

      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        {/* COMPACT PAGE INTRO */}
        <div className="grid gap-4 rounded-[22px] border border-black/5 bg-white p-4 shadow-[0_10px_34px_rgba(14,27,42,0.05)] md:p-5 lg:grid-cols-[minmax(0,1fr)_270px] lg:items-end">

          <div className="max-w-3xl">

            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#14757A]">
              RAHVAR TIRE
            </p>

            <h1 className="mt-1.5 text-[30px] font-black leading-tight md:text-[36px]">
              {t.title}
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52606D] md:text-[15px]">
              {t.description}
            </p>

          </div>

          <label className="text-xs font-black">
            {t.selectSize}

            <span className="mt-1 block text-[10px] font-medium leading-5 text-[#52606D]">
              {t.commonSizesOnly}
            </span>

            <select
              value={selectedSize}
              onChange={(event) =>
                setSelectedSize(
                  event.target.value
                )
              }
              dir="ltr"
              className="mt-1.5 w-full rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-4 py-2.5 text-sm font-black text-[#0E1B2A] outline-none transition focus:border-[#F28C28] focus:ring-4 focus:ring-[#F28C28]/10"
            >
              <option value="all">
                {t.allSizes}
              </option>

              {sizes.map((size) => (
                <option
                  key={size}
                  value={size}
                >
                  {size}
                </option>
              ))}
            </select>
          </label>

        </div>

        {/* SELECTED COUNT / ACTION */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-black/5 bg-white px-4 py-2.5 shadow-sm">

          <p className="text-sm font-black">
            <span className="text-[#F28C28]">
              {patterns.length}
            </span>{" "}
            {t.selectedProducts}
          </p>

          <Link
            href={`/${locale}/products`}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#0E1B2A] px-4 text-xs font-black transition hover:bg-[#172B40]"
            style={{
              color: "#ffffff",
              WebkitTextFillColor: "#ffffff",
            }}
          >
            <span
              style={{
                color: "#ffffff",
                WebkitTextFillColor: "#ffffff",
              }}
            >
              {t.addProducts}
            </span>
          </Link>

        </div>

        {/* COMPACT PRODUCT SUMMARY CARDS */}
        <div
          className={`mt-3 grid gap-4 ${
            patterns.length === 2
              ? "lg:grid-cols-2"
              : "lg:grid-cols-3"
          }`}
        >

          {patterns.map((pattern) => (
            <article
              key={pattern.slug}
              className="overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-[0_14px_44px_rgba(14,27,42,0.07)]"
            >

              <div className="grid sm:grid-cols-[190px_minmax(0,1fr)] lg:grid-cols-1">

                <div className="relative h-[175px] bg-gradient-to-b from-[#1A2A38] to-[#0D161E] lg:h-[190px]">

                  <Image
                    src={pattern.image}
                    alt={pattern.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 35vw, 30vw"
                    className="object-contain p-[18px]"
                  />

                </div>

                <div className="p-[14px]">

                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <p className="text-[11px] font-black tracking-[0.12em] text-[#14757A]">
                        {pattern.brand}
                      </p>

                      <h2 className="mt-1 text-2xl font-black leading-tight">
                        {pattern.model}
                      </h2>
                    </div>

                    <span className="rounded-lg bg-[#FFF3E4] px-2.5 py-1.5 text-[10px] font-black text-[#B85C00]">
                      {pattern.axle}
                    </span>

                  </div>

                  <div className="mt-3 grid gap-2">

                    <InfoRow
                      label={t.application}
                      value={pattern.application}
                    />

                  </div>

                  <div className="mt-3">

                    <p className="text-[10px] font-bold text-[#52606D]">
                      {t.sizes}
                    </p>

                    <div
                      dir="ltr"
                      className="mt-1.5 flex flex-wrap gap-1.5"
                    >
                      {pattern.sizes.map((size) => (
                        <span
                          key={size}
                          className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-black ${
                            selectedSize === size
                              ? "border-[#F28C28] bg-[#FFF3E4] text-[#0E1B2A]"
                              : "border-[#0E1B2A]/10 bg-[#F7F4EE]"
                          }`}
                        >
                          {size}
                        </span>
                      ))}
                    </div>

                  </div>

                  <Link
                    href={`/${locale}/products/${pattern.slug}`}
                    className="mt-3 flex min-h-[42px] items-center justify-center rounded-xl bg-[#0E1B2A] px-4 text-xs font-black transition hover:bg-[#172B40]"
                    style={{
                      color: "#ffffff",
                      WebkitTextFillColor: "#ffffff",
                    }}
                  >
                    <span
                      style={{
                        color: "#ffffff",
                        WebkitTextFillColor: "#ffffff",
                      }}
                    >
                      {t.view}
                    </span>
                  </Link>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* TECHNICAL COMPARISON */}
        <div className="mt-4">

          <div
            className={`grid gap-4 ${
              patterns.length === 2
                ? "lg:grid-cols-2"
                : "lg:grid-cols-3"
            }`}
          >

            {patterns.map((pattern) => {
              const variants =
                matchingVariants(
                  pattern
                );

              return (
                <section
                  key={pattern.slug}
                  className="self-start overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-sm"
                >

                  <div className="flex items-center justify-between gap-3 border-b border-black/5 px-4 py-3">

                    <div>

                      <p className="text-[10px] font-black tracking-[0.1em] text-[#14757A]">
                        {pattern.brand}
                      </p>

                      <h3 className="mt-0.5 text-lg font-black">
                        {pattern.model}
                      </h3>

                    </div>

                    <span className="rounded-full bg-[#F7F4EE] px-2.5 py-1.5 text-[10px] font-black">
                      {variants.length}{" "}
                      {t.variants}
                    </span>

                  </div>

                  {variants.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-[#52606D]">
                      {t.noVariant}
                    </div>
                  ) : (
                    <div className="divide-y divide-black/5">

                      {variants.map((variant) => (
                        <div
                          key={variant.slug}
                          className="px-4 py-3"
                        >

                          <div className="flex items-center justify-between gap-3">

                            <p
                              dir="ltr"
                              className="text-left text-[15px] font-black text-[#0E1B2A]"
                            >
                              {variant.size}
                            </p>

                            <span className="rounded-lg bg-[#E9F7F6] px-2 py-1 text-[10px] font-black text-[#14757A]">
                              {variant.pr}
                            </span>

                          </div>

                          <div className="mt-3 overflow-hidden rounded-xl border border-[#0E1B2A]/8 bg-[#F7F4EE]">

                            <div className="grid grid-cols-2 divide-x divide-[#0E1B2A]/8">

                              <div className="space-y-0 divide-y divide-[#0E1B2A]/8">

                                <CompactTechnicalRow
                                  label={t.load}
                                  value={variant.loadIndex}
                                />

                                <CompactTechnicalRow
                                  label={t.speed}
                                  value={variant.speedRating}
                                />

                                <CompactTechnicalRow
                                  label={t.rim}
                                  value={variant.rim}
                                />

                              </div>

                              <div className="space-y-0 divide-y divide-[#0E1B2A]/8">

                                <CompactTechnicalRow
                                  label={t.tread}
                                  value={
                                    variant.treadDepthMm !==
                                    null
                                      ? `${variant.treadDepthMm} mm`
                                      : null
                                  }
                                />

                                <CompactTechnicalRow
                                  label={t.width}
                                  value={
                                    variant.sectionWidthMm !==
                                    null
                                      ? `${variant.sectionWidthMm} mm`
                                      : null
                                  }
                                />

                                <CompactTechnicalRow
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

                          </div>

                        </div>
                      ))}

                    </div>
                  )}

                </section>
              );
            })}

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
    <div className="flex items-start justify-between gap-4 rounded-xl bg-[#F7F4EE] px-3 py-2.5">

      <span className="text-[10px] font-bold text-[#52606D]">
        {label}
      </span>

      <strong className="max-w-[70%] text-end text-[12px] leading-5">
        {value}
      </strong>

    </div>
  );
}


function CompactTechnicalRow({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="flex min-h-[42px] items-center justify-between gap-3 px-3 py-2">

      <span className="text-[9px] font-bold leading-4 text-[#52606D]">
        {label}
      </span>

      <strong
        dir="ltr"
        className="text-right text-[11px] font-black text-[#0E1B2A]"
      >
        {value || "—"}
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
    <div className="flex items-center justify-between gap-4">

      <span className="text-[10px] font-bold text-[#52606D]">
        {label}
      </span>

      <strong
        dir="ltr"
        className="text-right text-[12px]"
      >
        {value || "—"}
      </strong>

    </div>
  );
}