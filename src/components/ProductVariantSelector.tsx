"use client";

import {
  useMemo,
  useState,
} from "react";

import ProductQuoteButton from "@/components/ProductQuoteButton";
import RfqAddButton from "@/components/RfqAddButton";

import {
  getBaseSize,
  type Tire,
  type TireLocale,
} from "@/data/tires";

type Props = {
  locale: TireLocale;
  variants: Tire[];
};

const text = {
  fa: {
    title:
      "انتخاب Variant",

    description:
      "سایز و مشخصات فنی مورد نیاز را انتخاب کنید. می‌توانید برای یک Variant مستقیماً استعلام بفرستید یا چند Variant را به درخواست قیمت اضافه کنید.",

    sizeFilter:
      "فیلتر بر اساس سایز",

    allSizes:
      "همه سایزها",

    available:
      "Variant موجود",

    compare:
      "جدول مقایسه Variantها",

    size:
      "سایز",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speed:
      "Speed",

    rim:
      "Rim",

    width:
      "عرض مقطع",

    diameter:
      "قطر کلی",

    tread:
      "عمق آج",

    action:
      "انتخاب",

    select:
      "انتخاب",

    selected:
      "انتخاب شده",

    selectedTitle:
      "مشخصات Variant انتخاب‌شده",

    quoteTitle:
      "درخواست قیمت",

    quoteDescription:
      "برای همین Variant مستقیماً استعلام بفرستید یا آن را به لیست سفارش عمده اضافه کنید.",

    directQuote:
      "استعلام مستقیم این Variant",

    quantity:
      "تعداد",

    quantityHint:
      "تعداد مورد نیاز برای این Variant",

    selectedVariant:
      "Variant انتخاب‌شده",

    source:
      "منبع مشخصات",

    cataloguePage:
      "صفحه کاتالوگ",

    notAvailable:
      "—",
  },

  en: {
    title:
      "Choose Variant",

    description:
      "Choose the required technical variant. Send an individual inquiry or add several variants to one wholesale quote request.",

    sizeFilter:
      "Filter by Size",

    allSizes:
      "All Sizes",

    available:
      "Available Variants",

    compare:
      "Variant Comparison",

    size:
      "Size",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speed:
      "Speed",

    rim:
      "Rim",

    width:
      "Section Width",

    diameter:
      "Overall Diameter",

    tread:
      "Tread Depth",

    action:
      "Select",

    select:
      "Select",

    selected:
      "Selected",

    selectedTitle:
      "Selected Variant Specifications",

    quoteTitle:
      "Request Pricing",

    quoteDescription:
      "Request this variant directly or add it to a multi-product wholesale RFQ.",

    directQuote:
      "Request This Variant",

    quantity:
      "Quantity",

    quantityHint:
      "Required quantity for this variant",

    selectedVariant:
      "Selected Variant",

    source:
      "Specification Source",

    cataloguePage:
      "Catalogue Page",

    notAvailable:
      "—",
  },

  ar: {
    title:
      "اختيار الخيار الفني",

    description:
      "اختر المواصفات المطلوبة ويمكنك إرسال طلب لهذا الخيار أو إضافة عدة خيارات إلى طلب سعر واحد.",

    sizeFilter:
      "التصفية حسب المقاس",

    allSizes:
      "جميع المقاسات",

    available:
      "خيارات متاحة",

    compare:
      "مقارنة الخيارات",

    size:
      "المقاس",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speed:
      "Speed",

    rim:
      "الجنط",

    width:
      "عرض المقطع",

    diameter:
      "القطر الكلي",

    tread:
      "عمق المداس",

    action:
      "اختيار",

    select:
      "اختيار",

    selected:
      "تم الاختيار",

    selectedTitle:
      "مواصفات الخيار المحدد",

    quoteTitle:
      "طلب السعر",

    quoteDescription:
      "اطلب سعر هذا الخيار مباشرة أو أضفه إلى طلب جملة متعدد المنتجات.",

    directQuote:
      "طلب سعر هذا الخيار",

    quantity:
      "الكمية",

    quantityHint:
      "الكمية المطلوبة لهذا الخيار",

    selectedVariant:
      "الخيار المحدد",

    source:
      "مصدر المواصفات",

    cataloguePage:
      "صفحة الكتالوج",

    notAvailable:
      "—",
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

export default function ProductVariantSelector({
  locale,
  variants,
}: Props) {
  const t =
    text[locale];

  const sortedVariants =
    useMemo(() => {
      return [...variants].sort(
        (a, b) => {
          const sizeCompare =
            naturalSort(
              getBaseSize(
                a.size
              ),
              getBaseSize(
                b.size
              )
            );

          if (
            sizeCompare !== 0
          ) {
            return sizeCompare;
          }

          return naturalSort(
            a.pr,
            b.pr
          );
        }
      );
    }, [variants]);

  const sizes =
    useMemo(() => {
      return Array.from(
        new Set(
          sortedVariants.map(
            (variant) =>
              getBaseSize(
                variant.size
              )
          )
        )
      ).sort(naturalSort);
    }, [sortedVariants]);

  const [
    sizeFilter,
    setSizeFilter,
  ] =
    useState("all");

  const [
    selectedSlug,
    setSelectedSlug,
  ] =
    useState(
      sortedVariants[0]
        ?.slug || ""
    );

  const [
    quantity,
    setQuantity,
  ] =
    useState(1);

  const visibleVariants =
    useMemo(() => {
      if (
        sizeFilter ===
        "all"
      ) {
        return sortedVariants;
      }

      return sortedVariants.filter(
        (variant) =>
          getBaseSize(
            variant.size
          ) ===
          sizeFilter
      );
    }, [
      sizeFilter,
      sortedVariants,
    ]);

  const selected =
    sortedVariants.find(
      (variant) =>
        variant.slug ===
        selectedSlug
    ) ||
    visibleVariants[0] ||
    sortedVariants[0];

  if (!selected) {
    return null;
  }

  function changeSize(
    value: string
  ) {
    setSizeFilter(value);

    if (
      value === "all"
    ) {
      return;
    }

    if (
      getBaseSize(
        selected.size
      ) === value
    ) {
      return;
    }

    const first =
      sortedVariants.find(
        (variant) =>
          getBaseSize(
            variant.size
          ) === value
      );

    if (first) {
      setSelectedSlug(
        first.slug
      );
    }
  }

  const rows = [
    {
      label:
        t.size,

      value:
        selected.size,
    },

    {
      label:
        t.pr,

      value:
        selected.pr,
    },

    {
      label:
        t.loadIndex,

      value:
        selected.technical
          .loadIndex ||
        t.notAvailable,
    },

    {
      label:
        t.speed,

      value:
        selected.technical
          .speedRating ||
        t.notAvailable,
    },

    {
      label:
        t.rim,

      value:
        selected.technical
          .rim ||
        t.notAvailable,
    },

    {
      label:
        t.width,

      value:
        selected.technical
          .sectionWidthMm !==
        null
          ? `${selected.technical.sectionWidthMm} mm`
          : t.notAvailable,
    },

    {
      label:
        t.diameter,

      value:
        selected.technical
          .overallDiameterMm !==
        null
          ? `${selected.technical.overallDiameterMm} mm`
          : t.notAvailable,
    },

    {
      label:
        t.tread,

      value:
        selected.technical
          .treadDepthMm !==
        null
          ? `${selected.technical.treadDepthMm} mm`
          : t.notAvailable,
    },
  ];

  return (
    <div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

        <div className="max-w-3xl">

          <p className="text-sm font-black text-[#14757A]">
            KD TIRE
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            {t.title}
          </h2>

          <p className="mt-4 leading-8 text-[#6F7782]">
            {t.description}
          </p>

        </div>

        <label className="w-full text-sm font-black lg:max-w-[300px]">

          {t.sizeFilter}

          <select
            value={
              sizeFilter
            }
            onChange={(
              event
            ) =>
              changeSize(
                event.target
                  .value
              )
            }
            dir="ltr"
            className="mt-2 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-4 py-3.5 font-bold outline-none transition focus:border-[#F28C28] focus:ring-4 focus:ring-[#F28C28]/10"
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

      <div className="mt-8 flex flex-wrap gap-2">

        <span className="rounded-full bg-[#0E1B2A] px-4 py-2 text-xs font-black text-white">
          {
            visibleVariants.length
          }{" "}
          {t.available}
        </span>

        {sizes.map(
          (size) => (
            <button
              key={size}
              type="button"
              onClick={() =>
                changeSize(
                  size
                )
              }
              dir="ltr"
              className={`rounded-full border px-4 py-2 text-xs font-black transition ${
                sizeFilter ===
                size
                  ? "border-[#F28C28] bg-[#F28C28] text-[#0E1B2A]"
                  : "border-[#0E1B2A]/10 bg-white hover:border-[#F28C28]"
              }`}
            >
              {size}
            </button>
          )
        )}

      </div>

      {/* DESKTOP */}
      <div className="mt-10 hidden overflow-hidden rounded-[26px] border border-black/5 bg-white shadow-sm md:block">

        <div className="bg-[#0E1B2A] px-6 py-5 text-white">

          <h3 className="text-xl font-black">
            {t.compare}
          </h3>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead className="bg-[#F7F4EE] text-xs font-black text-[#6F7782]">

              <tr>

                <th className="px-5 py-4 text-start">
                  {t.size}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.pr}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.loadIndex}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.speed}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.rim}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.width}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.diameter}
                </th>

                <th className="px-5 py-4 text-start">
                  {t.tread}
                </th>

                <th className="px-5 py-4 text-center">
                  {t.action}
                </th>

              </tr>

            </thead>

            <tbody>

              {visibleVariants.map(
                (variant) => {
                  const active =
                    selected.slug ===
                    variant.slug;

                  return (
                    <tr
                      key={
                        variant.slug
                      }
                      onClick={() =>
                        setSelectedSlug(
                          variant.slug
                        )
                      }
                      className={`cursor-pointer border-t border-black/5 transition ${
                        active
                          ? "bg-[#FFF7EC]"
                          : "hover:bg-[#F7F4EE]/70"
                      }`}
                    >

                      <td
                        className="px-5 py-5 font-black"
                        dir="ltr"
                      >
                        {
                          variant.size
                        }
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {
                          variant.pr
                        }
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {variant
                          .technical
                          .loadIndex ||
                          t.notAvailable}
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {variant
                          .technical
                          .speedRating ||
                          t.notAvailable}
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {variant
                          .technical
                          .rim ||
                          t.notAvailable}
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {variant
                          .technical
                          .sectionWidthMm !==
                        null
                          ? `${variant.technical.sectionWidthMm} mm`
                          : t.notAvailable}
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {variant
                          .technical
                          .overallDiameterMm !==
                        null
                          ? `${variant.technical.overallDiameterMm} mm`
                          : t.notAvailable}
                      </td>

                      <td
                        className="px-5 py-5"
                        dir="ltr"
                      >
                        {variant
                          .technical
                          .treadDepthMm !==
                        null
                          ? `${variant.technical.treadDepthMm} mm`
                          : t.notAvailable}
                      </td>

                      <td className="px-5 py-5 text-center">

                        <button
                          type="button"
                          onClick={(
                            event
                          ) => {
                            event.stopPropagation();

                            setSelectedSlug(
                              variant.slug
                            );
                          }}
                          className={`rounded-xl px-4 py-2 text-xs font-black ${
                            active
                              ? "bg-[#F28C28] text-[#0E1B2A]"
                              : "bg-[#0E1B2A] text-white"
                          }`}
                        >
                          {active
                            ? t.selected
                            : t.select}
                        </button>

                      </td>

                    </tr>
                  );
                }
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* MOBILE */}
      <div className="mt-8 grid gap-4 md:hidden">

        {visibleVariants.map(
          (variant) => {
            const active =
              selected.slug ===
              variant.slug;

            return (
              <button
                key={
                  variant.slug
                }
                type="button"
                onClick={() =>
                  setSelectedSlug(
                    variant.slug
                  )
                }
                className={`rounded-[22px] border p-5 text-start ${
                  active
                    ? "border-[#F28C28] bg-[#FFF7EC]"
                    : "border-black/5 bg-white"
                }`}
              >

                <div className="flex justify-between gap-4">

                  <div>

                    <p
                      dir="ltr"
                      className="text-left text-lg font-black"
                    >
                      {
                        variant.size
                      }
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#14757A]">
                      {
                        variant.pr
                      }
                    </p>

                  </div>

                  <span
                    className={`rounded-full px-3 py-2 text-xs font-black ${
                      active
                        ? "bg-[#F28C28]"
                        : "bg-[#F7F4EE]"
                    }`}
                  >
                    {active
                      ? t.selected
                      : t.select}
                  </span>

                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-black/5 pt-5">

                  <MobileValue
                    label={
                      t.loadIndex
                    }
                    value={
                      variant
                        .technical
                        .loadIndex
                    }
                  />

                  <MobileValue
                    label={
                      t.speed
                    }
                    value={
                      variant
                        .technical
                        .speedRating
                    }
                  />

                  <MobileValue
                    label={
                      t.rim
                    }
                    value={
                      variant
                        .technical
                        .rim
                    }
                  />

                  <MobileValue
                    label={
                      t.tread
                    }
                    value={
                      variant
                        .technical
                        .treadDepthMm !==
                      null
                        ? `${variant.technical.treadDepthMm} mm`
                        : null
                    }
                  />

                </div>

              </button>
            );
          }
        )}

      </div>

      {/* SELECTED */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">

        <div>

          <p className="text-sm font-black text-[#14757A]">
            {
              t.selectedTitle
            }
          </p>

          <div className="mt-6 overflow-hidden rounded-[26px] border border-black/5 bg-white shadow-sm">

            {rows.map(
              (row) => (
                <div
                  key={
                    row.label
                  }
                  className="grid grid-cols-[0.9fr_1.1fr] gap-5 border-b border-black/5 px-6 py-5 last:border-b-0"
                >

                  <span className="text-[#6F7782]">
                    {row.label}
                  </span>

                  <strong
                    dir="ltr"
                    className="text-left"
                  >
                    {row.value}
                  </strong>

                </div>
              )
            )}

          </div>

          {selected.source && (
            <div className="mt-5 rounded-2xl border border-[#14757A]/15 bg-[#14757A]/5 p-5">

              <p className="font-black text-[#14757A]">
                {t.source}
              </p>

              <p className="mt-2 text-sm text-[#6F7782]">
                {
                  selected
                    .source
                    .document
                }

                {" · "}

                {
                  t.cataloguePage
                }
                {": "}

                {
                  selected
                    .source
                    .catalogPage
                }
              </p>

            </div>
          )}

        </div>

        {/* RFQ PANEL */}
        <aside>

          <div className="sticky top-28 rounded-[28px] bg-[#0E1B2A] p-8 text-white shadow-xl">

            <p className="text-sm font-black tracking-widest text-[#F28C28]">
              KD TIRE
            </p>

            <h3 className="mt-3 text-3xl font-black">
              {t.quoteTitle}
            </h3>

            <p className="mt-4 leading-7 text-white/55">
              {
                t.quoteDescription
              }
            </p>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">

              <p className="text-xs font-black uppercase tracking-[0.08em] text-white/35">
                {t.selectedVariant}
              </p>

              <p className="mt-3 text-sm text-white/45">
                {
                  selected.brand
                }
              </p>

              <p className="mt-1 text-2xl font-black">
                {
                  selected.model
                }
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">

                <RfqSpec
                  label={t.size}
                  value={selected.size}
                />

                <RfqSpec
                  label={t.pr}
                  value={selected.pr}
                />

                <RfqSpec
                  label={t.loadIndex}
                  value={
                    selected
                      .technical
                      .loadIndex
                  }
                />

                <RfqSpec
                  label={t.speed}
                  value={
                    selected
                      .technical
                      .speedRating
                  }
                />

              </div>

            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                <div>

                  <p className="text-sm font-black">
                    {t.quantity}
                  </p>

                  <p className="mt-1 text-xs text-white/40">
                    {t.quantityHint}
                  </p>

                </div>

                <div
                  dir="ltr"
                  className="flex overflow-hidden rounded-xl border border-white/10 bg-white/5"
                >

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(
                        (current) =>
                          Math.max(
                            1,
                            current - 1
                          )
                      )
                    }
                    className="h-12 w-12 text-lg font-black transition hover:bg-white/10"
                  >
                    −
                  </button>

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) => {
                      const next =
                        Number(
                          event.target.value
                        );

                      if (
                        Number.isFinite(
                          next
                        )
                      ) {
                        setQuantity(
                          Math.max(
                            1,
                            Math.floor(
                              next
                            )
                          )
                        );
                      }
                    }}
                    className="h-12 w-24 border-x border-white/10 bg-transparent px-2 text-center text-lg font-black text-white outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(
                        (current) =>
                          current + 1
                      )
                    }
                    className="h-12 w-12 text-lg font-black transition hover:bg-white/10"
                  >
                    +
                  </button>

                </div>

              </div>

            </div>

            <div className="mt-7 space-y-3">

              <RfqAddButton
                locale={locale}
                brand={
                  selected.brand
                }
                model={
                  selected.model
                }
                size={
                  selected.size
                }
                pr={
                  selected.pr
                }
                loadIndex={
                  selected
                    .technical
                    .loadIndex
                }
                speedRating={
                  selected
                    .technical
                    .speedRating
                }
                rim={
                  selected
                    .technical
                    .rim
                }
                treadDepthMm={
                  selected
                    .technical
                    .treadDepthMm
                }
                productRef={
                  selected.slug
                }
                quantity={
                  quantity
                }
              />

              <div className="flex items-center gap-4 py-1">

                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs text-white/30">
                  OR
                </span>

                <div className="h-px flex-1 bg-white/10" />

              </div>

              <ProductQuoteButton
                locale={locale}
                brand={
                  selected.brand
                }
                model={
                  selected.model
                }
                size={
                  selected.size
                }
                pr={
                  selected.pr
                }
                loadIndex={
                  selected
                    .technical
                    .loadIndex
                }
                speedRating={
                  selected
                    .technical
                    .speedRating
                }
                rim={
                  selected
                    .technical
                    .rim
                }
                treadDepthMm={
                  selected
                    .technical
                    .treadDepthMm
                }
                productRef={
                  selected.slug
                }
                label={
                  t.directQuote
                }
              />

            </div>

          </div>

        </aside>

      </div>

    </div>
  );
}

function RfqSpec({
  label,
  value,
}: {
  label: string;
  value:
    | string
    | null;
}) {
  return (
    <div className="rounded-xl bg-white/5 p-3">

      <p className="text-[11px] text-white/35">
        {label}
      </p>

      <strong
        dir="ltr"
        className="mt-1 block text-left text-sm"
      >
        {value || "—"}
      </strong>

    </div>
  );
}

function MobileValue({
  label,
  value,
}: {
  label: string;
  value:
    | string
    | null;
}) {
  return (
    <div>

      <p className="text-xs text-[#6F7782]">
        {label}
      </p>

      <strong
        dir="ltr"
        className="mt-1 block"
      >
        {value || "—"}
      </strong>

    </div>
  );
}