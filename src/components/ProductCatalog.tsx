"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import Image from "next/image";
import Link from "next/link";

import RfqAddButton from "@/components/RfqAddButton";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import type {
  TireLocale,
} from "@/data/tires";

type CatalogVariant = {
  slug: string;
  size: string;
  baseSize: string;
  pr: string;
  loadIndex: string | null;
  speedRating: string | null;
  rim: string | null;
  treadDepthMm: number | null;
};

type CatalogPattern = {
  slug: string;
  brand: string;
  model: string;
  pattern: string;

  axleCode: string;
  axle: string;

  applicationCode: string;
  application: string;

  image: string;
  alt: string;

  sizes: string[];
  prs: string[];

  variantCount: number;

  variants: CatalogVariant[];
};

type Props = {
  locale: TireLocale;
  patterns: CatalogPattern[];
};

type FilterKey =
  | "brand"
  | "size"
  | "axle"
  | "application"
  | "pr"
  | "load"
  | "speed"
  | "pattern";

const content = {
  fa: {
    filters:
      "فیلتر حرفه‌ای محصولات",

    brand:
      "برند",

    size:
      "سایز",

    axle:
      "محور",

    application:
      "نوع کاربری",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    pattern:
      "Pattern / مدل",

    allBrands:
      "همه برندها",

    allSizes:
      "همه سایزها",

    allAxles:
      "همه محورها",

    allApplications:
      "همه کاربردها",

    allPr:
      "همه PRها",

    allLoads:
      "همه Load Indexها",

    allSpeeds:
      "همه Speed Ratingها",

    allPatterns:
      "همه مدل‌ها",

    reset:
      "حذف همه فیلترها",

    results:
      "مدل پیدا شد",

    applicationLabel:
      "کاربرد",

    sizes:
      "سایزهای موجود",

    variants:
      "Variant",

    specifications:
      "مشاهده مدل",

    quickAdd:
      "افزودن سریع به سبد",

    chooseVariant:
      "Variant را انتخاب کنید",

    noResults:
      "هیچ مدلی با این ترکیب مشخصات پیدا نشد.",

    noResultsText:
      "یکی از فیلترها را تغییر دهید یا همه فیلترها را حذف کنید.",

    clearFilters:
      "نمایش همه مدل‌ها",

    activeFilters:
      "فیلترهای فعال",

    compare:
      "مقایسه",

    selected:
      "انتخاب شده",

    compareTitle:
      "مقایسه محصولات",

    compareText:
      "حداکثر ۳ Pattern را برای مقایسه انتخاب کنید.",

    compareNow:
      "مقایسه انتخاب‌ها",

    clearCompare:
      "حذف انتخاب‌ها",

    minimumCompare:
      "حداقل ۲ مدل انتخاب کنید",

    maxCompare:
      "حداکثر ۳ مدل قابل مقایسه است",

    closeFilters:
      "بستن فیلترها",

    filterResults:
      "نتایج فیلتر",

    advancedFilters:
      "فیلترهای فنی",

    coreFilters:
      "فیلترهای اصلی",
  },

  en: {
    filters:
      "Advanced Product Filters",

    brand:
      "Brand",

    size:
      "Size",

    axle:
      "Axle",

    application:
      "Application",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    pattern:
      "Pattern / Model",

    allBrands:
      "All Brands",

    allSizes:
      "All Sizes",

    allAxles:
      "All Axles",

    allApplications:
      "All Applications",

    allPr:
      "All PR",

    allLoads:
      "All Load Indexes",

    allSpeeds:
      "All Speed Ratings",

    allPatterns:
      "All Patterns",

    reset:
      "Clear All Filters",

    results:
      "Patterns Found",

    applicationLabel:
      "Application",

    sizes:
      "Available Sizes",

    variants:
      "Variants",

    specifications:
      "View Pattern",

    quickAdd:
      "Quick Add to Basket",

    chooseVariant:
      "Choose Variant",

    noResults:
      "No pattern matches this specification combination.",

    noResultsText:
      "Change one of the filters or clear all filters to view the catalogue.",

    clearFilters:
      "View All Patterns",

    activeFilters:
      "Active Filters",

    compare:
      "Compare",

    selected:
      "Selected",

    compareTitle:
      "Product Comparison",

    compareText:
      "Select up to 3 patterns to compare.",

    compareNow:
      "Compare Selected",

    clearCompare:
      "Clear Selection",

    minimumCompare:
      "Select at least 2 patterns",

    maxCompare:
      "Maximum 3 patterns can be compared",

    closeFilters:
      "Close Filters",

    filterResults:
      "Filtered Results",

    advancedFilters:
      "Technical Filters",

    coreFilters:
      "Core Filters",
  },

  ar: {
    filters:
      "فلترة المنتجات المتقدمة",

    brand:
      "العلامة التجارية",

    size:
      "المقاس",

    axle:
      "المحور",

    application:
      "الاستخدام",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    pattern:
      "النمط / الموديل",

    allBrands:
      "جميع العلامات",

    allSizes:
      "جميع المقاسات",

    allAxles:
      "جميع المحاور",

    allApplications:
      "جميع الاستخدامات",

    allPr:
      "جميع PR",

    allLoads:
      "جميع مؤشرات الحمولة",

    allSpeeds:
      "جميع رموز السرعة",

    allPatterns:
      "جميع الأنماط",

    reset:
      "إزالة جميع الفلاتر",

    results:
      "نمط",

    applicationLabel:
      "الاستخدام",

    sizes:
      "المقاسات المتاحة",

    variants:
      "خيارات",

    specifications:
      "عرض النمط",

    quickAdd:
      "إضافة سريعة إلى السلة",

    chooseVariant:
      "اختر الخيار",

    noResults:
      "لم يتم العثور على نمط بهذه المواصفات.",

    noResultsText:
      "قم بتغيير أحد الفلاتر أو إزالتها لعرض جميع المنتجات.",

    clearFilters:
      "عرض جميع الأنماط",

    activeFilters:
      "الفلاتر النشطة",

    compare:
      "مقارنة",

    selected:
      "تم الاختيار",

    compareTitle:
      "مقارنة المنتجات",

    compareText:
      "اختر حتى 3 أنماط للمقارنة.",

    compareNow:
      "مقارنة المحدد",

    clearCompare:
      "إزالة الاختيارات",

    minimumCompare:
      "اختر نمطين على الأقل",

    maxCompare:
      "يمكن مقارنة 3 أنماط كحد أقصى",

    closeFilters:
      "إغلاق الفلاتر",

    filterResults:
      "نتائج التصفية",

    advancedFilters:
      "الفلاتر الفنية",

    coreFilters:
      "الفلاتر الأساسية",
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

export default function ProductCatalog({
  locale,
  patterns,
}: Props) {
  const t =
    content[locale];

  const isRtl =
    locale !== "en";

  const router =
    useRouter();

  const pathname =
    usePathname();

  const searchParams =
    useSearchParams();

  const [
    compareSelection,
    setCompareSelection,
  ] = useState<string[]>([]);

  const [
    quickVariantByPattern,
    setQuickVariantByPattern,
  ] = useState<Record<string, string>>({});

  const [
    filtersOpen,
    setFiltersOpen,
  ] = useState(false);

  const brand =
    searchParams.get("brand") ||
    "all";

  const size =
    searchParams.get("size") ||
    "all";

  const axle =
    searchParams.get("axle") ||
    "all";

  const application =
    searchParams.get(
      "application"
    ) || "all";

  const pr =
    searchParams.get("pr") ||
    "all";

  const load =
    searchParams.get("load") ||
    "all";

  const speed =
    searchParams.get("speed") ||
    "all";

  const patternFilter =
    searchParams.get(
      "pattern"
    ) || "all";

  const brands =
    useMemo(
      () =>
        Array.from(
          new Set(
            patterns.map(
              (pattern) =>
                pattern.brand
            )
          )
        ).sort(naturalSort),
      [patterns]
    );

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

  const axles =
    useMemo(
      () =>
        Array.from(
          new Map(
            patterns.map(
              (pattern) => [
                pattern.axleCode,
                {
                  code:
                    pattern.axleCode,

                  label:
                    pattern.axle,
                },
              ]
            )
          ).values()
        ).sort((a, b) =>
          naturalSort(
            a.label,
            b.label
          )
        ),
      [patterns]
    );

  const applications =
    useMemo(
      () =>
        Array.from(
          new Map(
            patterns.map(
              (pattern) => [
                pattern.applicationCode,
                {
                  code:
                    pattern.applicationCode,

                  label:
                    pattern.application,
                },
              ]
            )
          ).values()
        ).sort((a, b) =>
          naturalSort(
            a.label,
            b.label
          )
        ),
      [patterns]
    );

  const prs =
    useMemo(
      () =>
        Array.from(
          new Set(
            patterns.flatMap(
              (pattern) =>
                pattern.variants.map(
                  (variant) =>
                    variant.pr
                )
            )
          )
        ).sort(naturalSort),
      [patterns]
    );

  const loadIndexes =
    useMemo(
      () =>
        Array.from(
          new Set(
            patterns.flatMap(
              (pattern) =>
                pattern.variants
                  .map(
                    (variant) =>
                      variant.loadIndex
                  )
                  .filter(
                    (
                      value
                    ): value is string =>
                      Boolean(value)
                  )
            )
          )
        ).sort(naturalSort),
      [patterns]
    );

  const speedRatings =
    useMemo(
      () =>
        Array.from(
          new Set(
            patterns.flatMap(
              (pattern) =>
                pattern.variants
                  .map(
                    (variant) =>
                      variant.speedRating
                  )
                  .filter(
                    (
                      value
                    ): value is string =>
                      Boolean(value)
                  )
            )
          )
        ).sort(naturalSort),
      [patterns]
    );

  const modelOptions =
    useMemo(
      () =>
        [...patterns]
          .map(
            (pattern) => ({
              slug:
                pattern.slug,

              label:
                `${pattern.brand} ${pattern.model}`,
            })
          )
          .sort((a, b) =>
            naturalSort(
              a.label,
              b.label
            )
          ),
      [patterns]
    );

  const filteredPatterns =
    useMemo(() => {
      return patterns.filter(
        (pattern) => {
          if (
            brand !== "all" &&
            pattern.brand !==
              brand
          ) {
            return false;
          }

          if (
            axle !== "all" &&
            pattern.axleCode !==
              axle
          ) {
            return false;
          }

          if (
            application !==
              "all" &&
            pattern.applicationCode !==
              application
          ) {
            return false;
          }

          if (
            patternFilter !==
              "all" &&
            pattern.slug !==
              patternFilter
          ) {
            return false;
          }

          const variantMatches =
            pattern.variants.some(
              (variant) => {
                const sizeMatches =
                  size === "all" ||
                  variant.baseSize ===
                    size;

                const prMatches =
                  pr === "all" ||
                  variant.pr === pr;

                const loadMatches =
                  load === "all" ||
                  variant.loadIndex ===
                    load;

                const speedMatches =
                  speed === "all" ||
                  variant.speedRating ===
                    speed;

                return (
                  sizeMatches &&
                  prMatches &&
                  loadMatches &&
                  speedMatches
                );
              }
            );

          return variantMatches;
        }
      );
    }, [
      application,
      axle,
      brand,
      load,
      patternFilter,
      patterns,
      pr,
      size,
      speed,
    ]);

  const filtersActive =
    brand !== "all" ||
    size !== "all" ||
    axle !== "all" ||
    application !== "all" ||
    pr !== "all" ||
    load !== "all" ||
    speed !== "all" ||
    patternFilter !== "all";

  function updateFilter(
    key: FilterKey,
    value: string
  ) {
    const params =
      new URLSearchParams(
        searchParams.toString()
      );

    if (value === "all") {
      params.delete(key);
    } else {
      params.set(
        key,
        value
      );
    }

    const query =
      params.toString();

    router.push(
      query
        ? `${pathname}?${query}`
        : pathname,
      {
        scroll: false,
      }
    );
  }

  function removeFilter(
    key: FilterKey
  ) {
    updateFilter(
      key,
      "all"
    );
  }

  function resetFilters() {
    router.push(
      pathname,
      {
        scroll: false,
      }
    );
  }

  function toggleCompare(
    slug: string
  ) {
    setCompareSelection(
      (current) => {
        if (
          current.includes(
            slug
          )
        ) {
          return current.filter(
            (item) =>
              item !== slug
          );
        }

        if (
          current.length >= 3
        ) {
          return current;
        }

        return [
          ...current,
          slug,
        ];
      }
    );
  }

  function openCompare() {
    if (
      compareSelection.length <
      2
    ) {
      return;
    }

    const products =
      compareSelection.join(",");

    router.push(
      `/${locale}/compare?products=${encodeURIComponent(
        products
      )}`
    );
  }

  const activeFilterItems =
    useMemo(() => {
      const items: {
        key: FilterKey;
        label: string;
      }[] = [];

      if (brand !== "all") {
        items.push({
          key: "brand",
          label: brand,
        });
      }

      if (size !== "all") {
        items.push({
          key: "size",
          label: size,
        });
      }

      if (axle !== "all") {
        const found =
          axles.find(
            (item) =>
              item.code ===
              axle
          );

        items.push({
          key: "axle",
          label:
            found?.label ||
            axle,
        });
      }

      if (
        application !== "all"
      ) {
        const found =
          applications.find(
            (item) =>
              item.code ===
              application
          );

        items.push({
          key:
            "application",

          label:
            found?.label ||
            application,
        });
      }

      if (pr !== "all") {
        items.push({
          key: "pr",
          label: pr,
        });
      }

      if (load !== "all") {
        items.push({
          key: "load",
          label: `LI ${load}`,
        });
      }

      if (speed !== "all") {
        items.push({
          key: "speed",
          label:
            `Speed ${speed}`,
        });
      }

      if (
        patternFilter !==
        "all"
      ) {
        const found =
          modelOptions.find(
            (item) =>
              item.slug ===
              patternFilter
          );

        items.push({
          key:
            "pattern",

          label:
            found?.label ||
            patternFilter,
        });
      }

      return items;
    }, [
      application,
      applications,
      axle,
      axles,
      brand,
      load,
      modelOptions,
      patternFilter,
      pr,
      size,
      speed,
    ]);

  useEffect(() => {
    setCompareSelection(
      (current) =>
        current.filter(
          (slug) =>
            patterns.some(
              (pattern) =>
                pattern.slug ===
                slug
            )
        )
    );
  }, [patterns]);

  useEffect(() => {
    setFiltersOpen(false);
  }, [
    application,
    axle,
    brand,
    load,
    patternFilter,
    pr,
    size,
    speed,
  ]);

  const selectClass =
    "mt-1.5 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-3 py-2 text-sm font-bold text-[#0E1B2A] outline-none transition focus:border-[#F28C28] focus:ring-4 focus:ring-[#F28C28]/10";

  return (
    <section className="bg-[#F7F4EE] py-4 md:py-5">

      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        {/* MOBILE / TABLET CATALOG BAR */}
        <div className="mb-3 flex items-center justify-between gap-3 xl:hidden">

          <div className="rounded-xl bg-white px-4 py-2.5 shadow-sm">
            <span className="text-lg font-black text-[#0E1B2A]">
              {filteredPatterns.length}
            </span>{" "}
            <span className="text-xs font-bold text-[#52606D]">
              {t.results}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              setFiltersOpen(true)
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0E1B2A] px-4 text-sm font-black text-white shadow-sm"
          >
            <FilterIcon />
            {t.filters}
          </button>

        </div>

        <div
          className={`grid gap-4 xl:items-start ${
            isRtl
              ? "xl:grid-cols-[minmax(0,1fr)_260px]"
              : "xl:grid-cols-[260px_minmax(0,1fr)]"
          }`}
        >

          {/* PRODUCT RESULTS */}
          <div
            className={`min-w-0 ${
              isRtl
                ? "xl:order-1"
                : "xl:order-2"
            }`}
          >
            {filteredPatterns.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">

                {filteredPatterns.map(
                  (pattern) => {
                    const selected =
                      compareSelection.includes(
                        pattern.slug
                      );

                    const compareDisabled =
                      compareSelection.length >=
                        3 &&
                      !selected;

                    const quickVariant =
                      pattern.variants.find(
                        (variant) =>
                          variant.slug ===
                          quickVariantByPattern[
                            pattern.slug
                          ]
                      ) ||
                      pattern.variants[0];

                    return (
                      <article
                        key={pattern.slug}
                        className={`group overflow-hidden rounded-[24px] border bg-white shadow-[0_14px_42px_rgba(14,27,42,0.07)] transition duration-300 hover:-translate-y-1.5 ${
                          selected
                            ? "border-[#F28C28]"
                            : "border-black/5"
                        }`}
                      >

                        <div className="relative">

                          <Link
                            href={`/${locale}/products/${pattern.slug}`}
                            className="relative block h-[250px] overflow-hidden bg-gradient-to-b from-[#1A2A38] to-[#0E171F]"
                          >

                            <Image
                              src={pattern.image}
                              alt={pattern.alt}
                              fill
                              sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1536px) 45vw, 28vw"
                              className="object-contain p-6 transition duration-500 group-hover:scale-[1.04]"
                            />

                            <span className="absolute right-3.5 top-3.5 rounded-full bg-[#F28C28] px-3 py-1.5 text-[10px] font-black text-[#0E1B2A]">
                              {pattern.axle}
                            </span>

                          </Link>

                          <button
                            type="button"
                            disabled={compareDisabled}
                            onClick={() =>
                              toggleCompare(
                                pattern.slug
                              )
                            }
                            className={`absolute bottom-3.5 left-3.5 z-20 rounded-xl px-3 py-2 text-[10px] font-black shadow-lg transition ${
                              selected
                                ? "bg-[#F28C28] text-[#0E1B2A]"
                                : compareDisabled
                                  ? "cursor-not-allowed bg-white/50 text-[#0E1B2A]/40"
                                  : "bg-white text-[#0E1B2A] hover:bg-[#F28C28]"
                            }`}
                          >
                            {selected
                              ? `✓ ${t.selected}`
                              : `+ ${t.compare}`}
                          </button>

                        </div>

                        <div className="p-[18px]">

                          <p className="text-xs font-black tracking-[0.08em] text-[#14757A]">
                            {pattern.brand}
                          </p>

                          <Link
                            href={`/${locale}/products/${pattern.slug}`}
                          >
                            <h2 className="mt-1 text-[24px] font-black leading-tight">
                              {pattern.model}
                            </h2>
                          </Link>

                          <div className="mt-3 rounded-xl bg-[#F7F4EE] px-3 py-2.5">

                            <p className="text-[11px] font-bold text-[#52606D]">
                              {t.applicationLabel}
                            </p>

                            <p className="mt-1 text-[13px] font-black">
                              {pattern.application}
                            </p>

                          </div>

                          <div className="mt-3.5">

                            <p className="text-[11px] font-bold text-[#52606D]">
                              {t.sizes}
                            </p>

                            <div
                              className="mt-2 flex flex-wrap gap-1.5"
                              dir="ltr"
                            >

                              {pattern.sizes.map(
                                (item) => (
                                  <span
                                    key={item}
                                    className="rounded-lg border border-[#0E1B2A]/10 px-2.5 py-1.5 text-[11px] font-black"
                                  >
                                    {item}
                                  </span>
                                )
                              )}

                            </div>

                          </div>

                          <div className="mt-3.5 flex items-center justify-between border-t border-black/5 pt-3 text-[11px] text-[#52606D]">

                            <span>
                              <strong className="text-[#0E1B2A]">
                                {pattern.variantCount}
                              </strong>{" "}
                              {t.variants}
                            </span>

                            <span dir="ltr">
                              {pattern.prs.join(
                                " / "
                              )}
                            </span>

                          </div>

                          {quickVariant && (
                            <div className="mt-3 rounded-xl border border-[#0E1B2A]/8 bg-[#F7F4EE] p-2.5">

                              <p className="mb-2 text-[10px] font-black text-[#52606D]">
                                {t.quickAdd}
                              </p>

                              <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_150px] md:grid-cols-1 2xl:grid-cols-[minmax(0,1fr)_150px]">

                                <select
                                  value={quickVariant.slug}
                                  onChange={(event) =>
                                    setQuickVariantByPattern(
                                      (current) => ({
                                        ...current,
                                        [pattern.slug]:
                                          event.target.value,
                                      })
                                    )
                                  }
                                  aria-label={`${t.chooseVariant}: ${pattern.brand} ${pattern.model}`}
                                  dir="ltr"
                                  className="min-h-[40px] w-full rounded-lg border border-[#0E1B2A]/10 bg-white px-2.5 text-[10px] font-black text-[#0E1B2A] outline-none focus:border-[#F28C28]"
                                >
                                  {pattern.variants.map(
                                    (variant) => (
                                      <option
                                        key={variant.slug}
                                        value={variant.slug}
                                      >
                                        {variant.size} · {variant.pr}
                                      </option>
                                    )
                                  )}
                                </select>

                                <RfqAddButton
                                  compact
                                  locale={locale}
                                  brand={pattern.brand}
                                  model={pattern.model}
                                  size={quickVariant.size}
                                  pr={quickVariant.pr}
                                  loadIndex={quickVariant.loadIndex}
                                  speedRating={quickVariant.speedRating}
                                  rim={quickVariant.rim}
                                  treadDepthMm={quickVariant.treadDepthMm}
                                  productRef={quickVariant.slug}
                                  quantity={1}
                                />

                              </div>

                            </div>
                          )}

                          <Link
                            href={`/${locale}/products/${pattern.slug}`}
                            aria-label={`${t.specifications}: ${pattern.brand} ${pattern.model}`}
                            className="mt-3.5 flex min-h-[44px] items-center justify-center rounded-xl bg-[#0E1B2A] px-4 text-center text-[13px] font-black transition hover:bg-[#172B40]"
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
                              {t.specifications}
                            </span>
                          </Link>

                        </div>

                      </article>
                    );
                  }
                )}

              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-[#0E1B2A]/15 bg-white px-6 py-12 text-center">

                <h3 className="text-2xl font-black">
                  {t.noResults}
                </h3>

                <p className="mt-3 text-[#52606D]">
                  {t.noResultsText}
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-xl bg-[#F28C28] px-6 py-3.5 font-black"
                >
                  {t.clearFilters}
                </button>

              </div>
            )}

          </div>

          {/* DESKTOP LEFT FILTER SIDEBAR */}
          <aside
            className={`hidden xl:block ${
              isRtl
                ? "xl:order-2"
                : "xl:order-1"
            }`}
          >

            <div className="sticky top-[88px] rounded-[22px] border border-black/5 bg-white p-3.5 shadow-[0_14px_42px_rgba(14,27,42,0.06)]">

              <FilterPanel
                t={t}
                brand={brand}
                size={size}
                axle={axle}
                application={application}
                pr={pr}
                load={load}
                speed={speed}
                patternFilter={patternFilter}
                brands={brands}
                sizes={sizes}
                axles={axles}
                applications={applications}
                prs={prs}
                loadIndexes={loadIndexes}
                speedRatings={speedRatings}
                modelOptions={modelOptions}
                selectClass={selectClass}
                filtersActive={filtersActive}
                activeFilterItems={activeFilterItems}
                updateFilter={updateFilter}
                removeFilter={removeFilter}
                resetFilters={resetFilters}
                resultCount={filteredPatterns.length}
              />

            </div>

          </aside>

        </div>

      </div>

      {/* MOBILE FILTER DRAWER */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[90] xl:hidden">

          <button
            type="button"
            aria-label={t.closeFilters}
            onClick={() =>
              setFiltersOpen(false)
            }
            className="absolute inset-0 bg-[#0B1622]/60 backdrop-blur-sm"
          />

          <div className="absolute inset-y-0 left-0 w-[min(360px,92vw)] overflow-y-auto bg-[#F7F4EE] p-4 shadow-[20px_0_70px_rgba(0,0,0,0.28)]">

            <div className="mb-4 flex items-center justify-between">

              <div>
                <p className="text-xs font-black tracking-[0.16em] text-[#14757A]">
                  RAHVAR TIRE
                </p>
                <h2 className="mt-1 text-xl font-black">
                  {t.filters}
                </h2>
              </div>

              <button
                type="button"
                aria-label={t.closeFilters}
                onClick={() =>
                  setFiltersOpen(false)
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0E1B2A]/10 bg-white text-xl font-black"
              >
                ×
              </button>

            </div>

            <div className="rounded-[22px] border border-black/5 bg-white p-4 shadow-sm">

              <FilterPanel
                t={t}
                brand={brand}
                size={size}
                axle={axle}
                application={application}
                pr={pr}
                load={load}
                speed={speed}
                patternFilter={patternFilter}
                brands={brands}
                sizes={sizes}
                axles={axles}
                applications={applications}
                prs={prs}
                loadIndexes={loadIndexes}
                speedRatings={speedRatings}
                modelOptions={modelOptions}
                selectClass={selectClass}
                filtersActive={filtersActive}
                activeFilterItems={activeFilterItems}
                updateFilter={updateFilter}
                removeFilter={removeFilter}
                resetFilters={resetFilters}
                resultCount={filteredPatterns.length}
                hideTitle
              />

            </div>

          </div>

        </div>
      )}

      {/* COMPARE BAR */}
      {compareSelection.length >
        0 && (
        <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4">

          <div className="mx-auto max-w-5xl rounded-[24px] border border-white/10 bg-[#0E1B2A]/95 p-5 text-white shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <p className="font-black">
                  {
                    t.compareTitle
                  }
                </p>

                <p className="mt-1 text-sm text-white/50">
                  {
                    t.compareText
                  }
                </p>

                <div className="mt-3 flex flex-wrap gap-2">

                  {compareSelection.map(
                    (slug) => {
                      const product =
                        patterns.find(
                          (pattern) =>
                            pattern.slug ===
                            slug
                        );

                      if (
                        !product
                      ) {
                        return null;
                      }

                      return (
                        <button
                          key={slug}
                          type="button"
                          onClick={() =>
                            toggleCompare(
                              slug
                            )
                          }
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-black"
                        >
                          {
                            product.brand
                          }{" "}
                          {
                            product.model
                          }{" "}
                          ×
                        </button>
                      );
                    }
                  )}

                </div>

              </div>

              <div className="flex flex-col gap-2 sm:flex-row">

                <button
                  type="button"
                  onClick={() =>
                    setCompareSelection(
                      []
                    )
                  }
                  className="rounded-xl border border-white/15 px-5 py-3 text-sm font-black"
                >
                  {
                    t.clearCompare
                  }
                </button>

                <button
                  type="button"
                  disabled={
                    compareSelection.length <
                    2
                  }
                  onClick={
                    openCompare
                  }
                  className="rounded-xl bg-[#F28C28] px-6 py-3 text-sm font-black text-[#0E1B2A] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {compareSelection.length <
                  2
                    ? t.minimumCompare
                    : t.compareNow}
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}

type FilterPanelProps = {
  t: (typeof content)[TireLocale];
  brand: string;
  size: string;
  axle: string;
  application: string;
  pr: string;
  load: string;
  speed: string;
  patternFilter: string;
  brands: string[];
  sizes: string[];
  axles: {
    code: string;
    label: string;
  }[];
  applications: {
    code: string;
    label: string;
  }[];
  prs: string[];
  loadIndexes: string[];
  speedRatings: string[];
  modelOptions: {
    slug: string;
    label: string;
  }[];
  selectClass: string;
  filtersActive: boolean;
  activeFilterItems: {
    key: FilterKey;
    label: string;
  }[];
  updateFilter: (
    key: FilterKey,
    value: string
  ) => void;
  removeFilter: (
    key: FilterKey
  ) => void;
  resetFilters: () => void;
  resultCount: number;
  hideTitle?: boolean;
};

function FilterPanel({
  t,
  brand,
  size,
  axle,
  application,
  pr,
  load,
  speed,
  patternFilter,
  brands,
  sizes,
  axles,
  applications,
  prs,
  loadIndexes,
  speedRatings,
  modelOptions,
  selectClass,
  filtersActive,
  activeFilterItems,
  updateFilter,
  removeFilter,
  resetFilters,
  resultCount,
  hideTitle = false,
}: FilterPanelProps) {
  return (
    <>
      {!hideTitle && (
        <div className="mb-3 flex items-center justify-between gap-3 rounded-xl bg-[#F7F4EE] px-3 py-2.5">

          <div className="min-w-0">
            <p className="text-[9px] font-black uppercase tracking-[0.14em] text-[#14757A]">
              RAHVAR TIRE
            </p>

            <h3 className="mt-0.5 truncate text-sm font-black leading-tight">
              {t.filters}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 shadow-sm">
            <span className="text-base font-black leading-none text-[#0E1B2A]">
              {resultCount}
            </span>
            <span className="max-w-[58px] text-[9px] font-bold leading-tight text-[#52606D]">
              {t.results}
            </span>
          </div>

        </div>
      )}

      <div>
        <p className="mb-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#52606D]">
          {t.coreFilters}
        </p>

        <div className="grid gap-2.5">
          <FilterSelect
            label={t.brand}
            value={brand}
            onChange={(value) =>
              updateFilter(
                "brand",
                value
              )
            }
            className={selectClass}
          >
            <option value="all">
              {t.allBrands}
            </option>
            {brands.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            label={t.size}
            value={size}
            onChange={(value) =>
              updateFilter(
                "size",
                value
              )
            }
            className={selectClass}
            dir="ltr"
          >
            <option value="all">
              {t.allSizes}
            </option>
            {sizes.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            label={t.axle}
            value={axle}
            onChange={(value) =>
              updateFilter(
                "axle",
                value
              )
            }
            className={selectClass}
          >
            <option value="all">
              {t.allAxles}
            </option>
            {axles.map((item) => (
              <option
                key={item.code}
                value={item.code}
              >
                {item.label}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            label={t.application}
            value={application}
            onChange={(value) =>
              updateFilter(
                "application",
                value
              )
            }
            className={selectClass}
          >
            <option value="all">
              {t.allApplications}
            </option>
            {applications.map((item) => (
              <option
                key={item.code}
                value={item.code}
              >
                {item.label}
              </option>
            ))}
          </FilterSelect>
        </div>

        <details
          className="group mt-3 rounded-xl border border-[#0E1B2A]/8 bg-[#F7F4EE]"
          open={
            patternFilter !== "all" ||
            pr !== "all" ||
            load !== "all" ||
            speed !== "all"
          }
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2.5 text-xs font-black text-[#0E1B2A]">
            <span>
              {t.advancedFilters}
            </span>

            <span className="text-base text-[#14757A] transition group-open:rotate-45">
              +
            </span>
          </summary>

          <div className="grid gap-2.5 border-t border-[#0E1B2A]/8 px-3 pb-3 pt-2.5">
            <FilterSelect
              label={t.pattern}
              value={patternFilter}
              onChange={(value) =>
                updateFilter(
                  "pattern",
                  value
                )
              }
              className={selectClass}
            >
              <option value="all">
                {t.allPatterns}
              </option>
              {modelOptions.map((item) => (
                <option
                  key={item.slug}
                  value={item.slug}
                >
                  {item.label}
                </option>
              ))}
            </FilterSelect>

            <div className="grid grid-cols-2 gap-2">
              <FilterSelect
                label={t.pr}
                value={pr}
                onChange={(value) =>
                  updateFilter(
                    "pr",
                    value
                  )
                }
                className={selectClass}
                dir="ltr"
              >
                <option value="all">
                  {t.allPr}
                </option>
                {prs.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </FilterSelect>

              <FilterSelect
                label={t.loadIndex}
                value={load}
                onChange={(value) =>
                  updateFilter(
                    "load",
                    value
                  )
                }
                className={selectClass}
                dir="ltr"
              >
                <option value="all">
                  {t.allLoads}
                </option>
                {loadIndexes.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </FilterSelect>
            </div>

            <FilterSelect
              label={t.speedRating}
              value={speed}
              onChange={(value) =>
                updateFilter(
                  "speed",
                  value
                )
              }
              className={selectClass}
              dir="ltr"
            >
              <option value="all">
                {t.allSpeeds}
              </option>
              {speedRatings.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </FilterSelect>
          </div>
        </details>

      </div>

      {filtersActive && (
        <div className="mt-3 border-t border-black/5 pt-3">

          <p className="mb-2 text-[11px] font-black text-[#52606D]">
            {t.activeFilters}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {activeFilterItems.map(
              (item) => (
                <button
                  type="button"
                  key={item.key}
                  onClick={() =>
                    removeFilter(
                      item.key
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1B2A] px-2.5 py-1.5 text-[11px] font-black text-white"
                >
                  {item.label}
                  <span className="text-[#F28C28]">
                    ×
                  </span>
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 w-full rounded-xl border border-[#F28C28]/30 bg-[#FFF7EC] px-4 py-2.5 text-xs font-black text-[#0E1B2A]"
          >
            {t.reset}
          </button>

        </div>
      )}

    </>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  className,
  children,
  dir,
}: {
  label: string;
  value: string;
  onChange: (
    value: string
  ) => void;
  className: string;
  children: ReactNode;
  dir?: "ltr" | "rtl";
}) {
  return (
    <label className="text-[11px] font-black text-[#0E1B2A]">
      {label}

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        className={className}
        dir={dir}
      >
        {children}
      </select>
    </label>
  );
}

function FilterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 5h16" />
      <path d="M7 12h10" />
      <path d="M10 19h4" />
    </svg>
  );
}

