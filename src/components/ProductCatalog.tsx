"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import type {
  TireLocale,
} from "@/data/tires";

type CatalogVariant = {
  size: string;
  baseSize: string;
  pr: string;
  loadIndex: string | null;
  speedRating: string | null;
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
      "جستجو و فیلتر محصولات",

    search:
      "جستجوی سریع",

    searchPlaceholder:
      "برند، مدل، Pattern یا سایز را جستجو کنید...",

    searchHint:
      "مثلاً CP963، COPARTNER یا 315/80R22.5",

    quickSizes:
      "سایزهای پرکاربرد",

    moreFilters:
      "فیلترهای بیشتر",

    hideFilters:
      "بستن فیلترها",

    clearSearch:
      "پاک کردن جستجو",

    liveSearch:
      "جستجوی زنده",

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

    chooseVariant:
      "انتخاب Variant و درخواست قیمت",

    sizeCount:
      "تعداد سایز",

    prRange:
      "بازه PR",

    axleLabel:
      "محور",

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
  },

  en: {
    filters:
      "Search & Filter Products",

    search:
      "Quick Search",

    searchPlaceholder:
      "Search by brand, model, pattern or size...",

    searchHint:
      "e.g. CP963, COPARTNER or 315/80R22.5",

    quickSizes:
      "Popular Sizes",

    moreFilters:
      "More Filters",

    hideFilters:
      "Hide Filters",

    clearSearch:
      "Clear Search",

    liveSearch:
      "Live Search",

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

    chooseVariant:
      "Choose Variant & Request Quote",

    sizeCount:
      "Size Count",

    prRange:
      "PR Range",

    axleLabel:
      "Axle",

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
  },

  ar: {
    filters:
      "البحث وفلترة المنتجات",

    search:
      "بحث سريع",

    searchPlaceholder:
      "ابحث بالعلامة أو الموديل أو النمط أو المقاس...",

    searchHint:
      "مثال CP963 أو COPARTNER أو 315/80R22.5",

    quickSizes:
      "المقاسات الشائعة",

    moreFilters:
      "فلاتر إضافية",

    hideFilters:
      "إخفاء الفلاتر",

    clearSearch:
      "مسح البحث",

    liveSearch:
      "بحث مباشر",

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

    chooseVariant:
      "اختيار الخيار وطلب السعر",

    sizeCount:
      "عدد المقاسات",

    prRange:
      "نطاق PR",

    axleLabel:
      "المحور",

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
  },
};

const preferredQuickSizes = [
  "315/80R22.5",
  "385/65R22.5",
  "295/80R22.5",
  "12R22.5",
  "13R22.5",
];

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
    showAdvancedFilters,
    setShowAdvancedFilters,
  ] = useState(false);

  const query =
    searchParams.get("q") ||
    "";

  const [
    searchDraft,
    setSearchDraft,
  ] = useState(query);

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

  const quickSizes =
    useMemo(() => {
      const available =
        new Set(sizes);

      const preferred =
        preferredQuickSizes.filter(
          (item) =>
            available.has(item)
        );

      const fallback =
        sizes
          .filter(
            (item) =>
              !preferred.includes(
                item
              )
          )
          .slice(
            0,
            Math.max(
              0,
              5 -
                preferred.length
            )
          );

      return [
        ...preferred,
        ...fallback,
      ].slice(0, 5);
    }, [sizes]);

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
          const normalizedQuery =
            query
              .toLocaleLowerCase()
              .trim();

          if (normalizedQuery) {
            const searchable =
              [
                pattern.brand,
                pattern.model,
                pattern.pattern,
                pattern.axle,
                pattern.application,
                ...pattern.sizes,
                ...pattern.variants.flatMap(
                  (variant) => [
                    variant.size,
                    variant.baseSize,
                    variant.pr,
                    variant.loadIndex || "",
                    variant.speedRating || "",
                  ]
                ),
              ]
                .join(" ")
                .toLocaleLowerCase();

            if (
              !searchable.includes(
                normalizedQuery
              )
            ) {
              return false;
            }
          }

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
      query,
      size,
      speed,
    ]);

  const filtersActive =
    Boolean(query) ||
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

  function updateSearch(
    value: string
  ) {
    const params =
      new URLSearchParams(
        searchParams.toString()
      );

    const cleaned =
      value.trim();

    if (cleaned) {
      params.set(
        "q",
        cleaned
      );
    } else {
      params.delete("q");
    }

    const nextQuery =
      params.toString();

    router.push(
      nextQuery
        ? `${pathname}?${nextQuery}`
        : pathname,
      {
        scroll: false,
      }
    );
  }

  function clearSearch() {
    setSearchDraft("");
    updateSearch("");
  }

  function toggleQuickSize(
    value: string
  ) {
    updateFilter(
      "size",
      size === value
        ? "all"
        : value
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
    setSearchDraft("");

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
    setSearchDraft(query);
  }, [query]);

  useEffect(() => {
    const cleanedDraft =
      searchDraft.trim();

    if (
      cleanedDraft ===
      query
    ) {
      return;
    }

    const timer =
      window.setTimeout(
        () => {
          updateSearch(
            cleanedDraft
          );
        },
        300
      );

    return () =>
      window.clearTimeout(
        timer
      );
  }, [
    query,
    searchDraft,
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

  const selectClass =
    "mt-2 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-4 py-3.5 font-bold text-[#0E1B2A] outline-none transition focus:border-[#F28C28] focus:ring-4 focus:ring-[#F28C28]/10";

  return (
    <section className="bg-[#F7F4EE] py-20 md:py-24">

      <div className="mx-auto max-w-7xl px-6">

        {/* FILTERS */}
        <div className="rounded-[30px] border border-black/5 bg-white p-6 shadow-[0_18px_60px_rgba(14,27,42,0.07)] md:p-8">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <p className="text-sm font-black text-[#14757A]">
                KD TIRE
              </p>

              <h2 className="mt-2 text-2xl font-black md:text-3xl">
                {t.filters}
              </h2>
            </div>

            <div className="w-fit rounded-xl bg-[#F7F4EE] px-5 py-3 text-sm font-bold text-[#6F7782]">

              <span className="text-xl font-black text-[#0E1B2A]">
                {
                  filteredPatterns.length
                }
              </span>{" "}

              {t.results}

            </div>

          </div>

          <div className="mt-8">

            <label className="text-sm font-black">
              {t.search}
            </label>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                updateSearch(
                  searchDraft
                );
              }}
              className="mt-2 flex flex-col gap-3 sm:flex-row"
            >

              <div className="relative flex-1">

                <input
                  type="search"
                  value={
                    searchDraft
                  }
                  onChange={(
                    event
                  ) =>
                    setSearchDraft(
                      event.target.value
                    )
                  }
                  placeholder={
                    t.searchPlaceholder
                  }
                  className="min-h-[56px] w-full rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-5 pr-12 text-base font-bold text-[#0E1B2A] outline-none transition placeholder:font-medium placeholder:text-[#6F7782]/60 focus:border-[#F28C28] focus:bg-white focus:ring-4 focus:ring-[#F28C28]/10"
                />

                {(searchDraft ||
                  query) && (
                  <button
                    type="button"
                    aria-label={
                      t.clearSearch
                    }
                    onClick={
                      clearSearch
                    }
                    className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg font-black text-[#6F7782] shadow-sm transition hover:text-[#0E1B2A]"
                  >
                    ×
                  </button>
                )}

              </div>

              <button
                type="submit"
                className="min-h-[56px] rounded-xl bg-[#0E1B2A] px-7 font-black text-white transition hover:bg-[#17324B]"
              >
                {t.search}
              </button>

            </form>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#6F7782]">

              <span>
                {t.searchHint}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF5F2] px-2.5 py-1 font-black text-[#14757A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#14757A]" />
                {t.liveSearch}
              </span>

            </div>

          </div>

          {quickSizes.length >
            0 && (
            <div className="mt-7">

              <p className="text-xs font-black text-[#6F7782]">
                {t.quickSizes}
              </p>

              <div
                dir="ltr"
                className="mt-3 flex flex-wrap gap-2"
              >

                {quickSizes.map(
                  (item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() =>
                        toggleQuickSize(
                          item
                        )
                      }
                      className={`rounded-full border px-4 py-2.5 text-xs font-black transition ${
                        size === item
                          ? "border-[#F28C28] bg-[#F28C28] text-[#0E1B2A]"
                          : "border-[#0E1B2A]/10 bg-[#F7F4EE] text-[#0E1B2A] hover:border-[#F28C28]"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

              </div>

            </div>
          )}

          <div className="mt-7 lg:hidden">

            <button
              type="button"
              onClick={() =>
                setShowAdvancedFilters(
                  (current) =>
                    !current
                )
              }
              className="flex min-h-[52px] w-full items-center justify-between rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-5 text-sm font-black"
            >
              <span>
                {showAdvancedFilters
                  ? t.hideFilters
                  : t.moreFilters}
              </span>

              <span className="text-xl">
                {showAdvancedFilters
                  ? "−"
                  : "+"}
              </span>
            </button>

          </div>

          <div
            className={`${
              showAdvancedFilters
                ? "block"
                : "hidden"
            } lg:block`}
          >

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

            <label className="text-sm font-black">
              {t.brand}

              <select
                value={brand}
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "brand",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
              >
                <option value="all">
                  {t.allBrands}
                </option>

                {brands.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="text-sm font-black">
              {t.size}

              <select
                value={size}
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "size",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
                dir="ltr"
              >
                <option value="all">
                  {t.allSizes}
                </option>

                {sizes.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="text-sm font-black">
              {t.axle}

              <select
                value={axle}
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "axle",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
              >
                <option value="all">
                  {t.allAxles}
                </option>

                {axles.map(
                  (item) => (
                    <option
                      key={
                        item.code
                      }
                      value={
                        item.code
                      }
                    >
                      {
                        item.label
                      }
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="text-sm font-black">
              {t.application}

              <select
                value={
                  application
                }
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "application",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
              >
                <option value="all">
                  {
                    t.allApplications
                  }
                </option>

                {applications.map(
                  (item) => (
                    <option
                      key={
                        item.code
                      }
                      value={
                        item.code
                      }
                    >
                      {
                        item.label
                      }
                    </option>
                  )
                )}
              </select>
            </label>

          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

            <label className="text-sm font-black">
              {t.pr}

              <select
                value={pr}
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "pr",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
                dir="ltr"
              >
                <option value="all">
                  {t.allPr}
                </option>

                {prs.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="text-sm font-black">
              {t.loadIndex}

              <select
                value={load}
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "load",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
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
              </select>
            </label>

            <label className="text-sm font-black">
              {t.speedRating}

              <select
                value={speed}
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "speed",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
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
              </select>
            </label>

            <label className="text-sm font-black">
              {t.pattern}

              <select
                value={
                  patternFilter
                }
                onChange={(
                  event
                ) =>
                  updateFilter(
                    "pattern",
                    event.target.value
                  )
                }
                className={
                  selectClass
                }
              >
                <option value="all">
                  {t.allPatterns}
                </option>

                {modelOptions.map(
                  (item) => (
                    <option
                      key={
                        item.slug
                      }
                      value={
                        item.slug
                      }
                    >
                      {
                        item.label
                      }
                    </option>
                  )
                )}
              </select>
            </label>

          </div>

          </div>

          {filtersActive && (
            <div className="mt-7 border-t border-black/5 pt-6">

              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div>

                  <p className="mb-3 text-xs font-black text-[#6F7782]">
                    {
                      t.activeFilters
                    }
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {query && (
                      <button
                        type="button"
                        onClick={
                          clearSearch
                        }
                        className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#14757A] px-4 py-2 text-xs font-black text-white"
                      >
                        <span className="max-w-[260px] truncate">
                          “{query}”
                        </span>

                        <span className="text-[#F28C28]">
                          ×
                        </span>
                      </button>
                    )}

                    {activeFilterItems.map(
                      (item) => (
                        <button
                          type="button"
                          key={
                            item.key
                          }
                          onClick={() =>
                            removeFilter(
                              item.key
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#0E1B2A] px-4 py-2 text-xs font-black text-white"
                        >
                          {
                            item.label
                          }

                          <span className="text-[#F28C28]">
                            ×
                          </span>
                        </button>
                      )
                    )}

                  </div>

                </div>

                <button
                  type="button"
                  onClick={
                    resetFilters
                  }
                  className="w-fit rounded-xl border border-[#F28C28]/30 bg-[#FFF7EC] px-5 py-3 text-sm font-black"
                >
                  {t.reset}
                </button>

              </div>

            </div>
          )}

        </div>

        {/* PRODUCTS */}
        {filteredPatterns.length >
        0 ? (
          <div
            className={`mt-12 grid gap-8 ${
              filteredPatterns.length ===
              1
                ? "mx-auto max-w-2xl grid-cols-1"
                : filteredPatterns.length ===
                    2
                  ? "mx-auto max-w-5xl grid-cols-1 md:grid-cols-2"
                  : "md:grid-cols-2 xl:grid-cols-3"
            }`}
          >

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

                return (
                  <article
                    key={
                      pattern.slug
                    }
                    className={`group overflow-hidden rounded-[28px] border bg-white shadow-[0_18px_60px_rgba(14,27,42,0.08)] transition duration-300 hover:-translate-y-2 ${
                      filteredPatterns.length ===
                      1
                        ? "shadow-[0_24px_80px_rgba(14,27,42,0.12)]"
                        : ""
                    } ${
                      selected
                        ? "border-[#F28C28]"
                        : "border-black/5"
                    }`}
                  >

                    <div className="relative">

                      <Link
                        href={`/${locale}/products/${pattern.slug}`}
                        className={`relative block overflow-hidden bg-gradient-to-b from-[#1A2A38] to-[#0E171F] ${
                          filteredPatterns.length ===
                          1
                            ? "h-[360px] md:h-[430px]"
                            : "h-[330px] md:h-[390px]"
                        }`}
                      >

                        <Image
                          src={
                            pattern.image
                          }
                          alt={
                            pattern.alt
                          }
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain p-8 transition duration-500 group-hover:scale-110"
                        />

                        <span className="absolute right-5 top-5 rounded-full bg-[#F28C28] px-4 py-2 text-xs font-black text-[#0E1B2A]">
                          {
                            pattern.axle
                          }
                        </span>

                      </Link>

                      <button
                        type="button"
                        disabled={
                          compareDisabled
                        }
                        onClick={() =>
                          toggleCompare(
                            pattern.slug
                          )
                        }
                        className={`absolute bottom-5 left-5 z-20 rounded-xl px-4 py-3 text-xs font-black shadow-lg transition ${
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

                    <div className="p-7 md:p-8">

                      <div className="flex items-start justify-between gap-5">

                        <div className="min-w-0">

                          <p className="text-sm font-black text-[#14757A]">
                            {
                              pattern.brand
                            }
                          </p>

                          <Link
                            href={`/${locale}/products/${pattern.slug}`}
                          >
                            <h2 className="mt-1 truncate text-3xl font-black">
                              {
                                pattern.model
                              }
                            </h2>
                          </Link>

                        </div>

                        <div className="shrink-0 rounded-xl bg-[#FFF7EC] px-3 py-2 text-center">

                          <p className="text-[10px] font-bold text-[#6F7782]">
                            {t.variants}
                          </p>

                          <p className="mt-1 text-xl font-black text-[#F28C28]">
                            {
                              pattern.variantCount
                            }
                          </p>

                        </div>

                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">

                        <div className="rounded-2xl bg-[#F7F4EE] p-4">

                          <p className="text-[11px] font-bold text-[#6F7782]">
                            {t.axleLabel}
                          </p>

                          <p className="mt-1 text-sm font-black text-[#0E1B2A]">
                            {
                              pattern.axle
                            }
                          </p>

                        </div>

                        <div className="rounded-2xl bg-[#F7F4EE] p-4">

                          <p className="text-[11px] font-bold text-[#6F7782]">
                            {
                              t.applicationLabel
                            }
                          </p>

                          <p className="mt-1 line-clamp-2 text-sm font-black text-[#0E1B2A]">
                            {
                              pattern.application
                            }
                          </p>

                        </div>

                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3">

                        <div className="rounded-xl border border-[#0E1B2A]/10 bg-white p-3">

                          <p className="text-[11px] font-bold text-[#6F7782]">
                            {t.sizeCount}
                          </p>

                          <p className="mt-1 text-lg font-black text-[#0E1B2A]">
                            {
                              pattern.sizes.length
                            }
                          </p>

                        </div>

                        <div className="rounded-xl border border-[#0E1B2A]/10 bg-white p-3">

                          <p className="text-[11px] font-bold text-[#6F7782]">
                            {t.prRange}
                          </p>

                          <p
                            dir="ltr"
                            className="mt-1 text-left text-sm font-black text-[#0E1B2A]"
                          >
                            {
                              pattern.prs.length > 0
                                ? pattern.prs.join(
                                    " / "
                                  )
                                : "—"
                            }
                          </p>

                        </div>

                      </div>

                      <div className="mt-5">

                        <p className="text-xs font-bold text-[#6F7782]">
                          {t.sizes}
                        </p>

                        <div
                          className="mt-2 flex flex-wrap gap-2"
                          dir="ltr"
                        >

                          {pattern.sizes.map(
                            (item) => (
                              <button
                                type="button"
                                key={
                                  item
                                }
                                onClick={() =>
                                  updateFilter(
                                    "size",
                                    item
                                  )
                                }
                                className="rounded-lg border border-[#0E1B2A]/10 px-3 py-2 text-xs font-black transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
                              >
                                {
                                  item
                                }
                              </button>
                            )
                          )}

                        </div>

                      </div>

                      <div className="mt-6 grid gap-3 sm:grid-cols-[0.72fr_1.28fr]">

                        <Link
                          href={`/${locale}/products/${pattern.slug}`}
                          className="flex min-h-[54px] items-center justify-center rounded-xl border border-[#0E1B2A]/10 bg-white px-4 text-center text-sm font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
                        >
                          {
                            t.specifications
                          }
                        </Link>

                        <Link
                          href={`/${locale}/products/${pattern.slug}`}
                          className="flex min-h-[54px] items-center justify-center rounded-xl bg-[#0E1B2A] px-4 text-center text-sm font-black transition hover:bg-[#17324B]"
                        >
                          <span
                            style={{
                              color: "#ffffff",
                              WebkitTextFillColor:
                                "#ffffff",
                              opacity: 1,
                              visibility:
                                "visible",
                            }}
                            className="block text-center leading-5"
                          >
                            {
                              t.chooseVariant
                            }
                          </span>
                        </Link>

                      </div>

                    </div>

                  </article>
                );
              }
            )}

          </div>
        ) : (
          <div className="mt-12 rounded-[30px] border border-dashed border-[#0E1B2A]/15 bg-white px-6 py-20 text-center">

            <h3 className="text-2xl font-black">
              {t.noResults}
            </h3>

            <p className="mt-3 text-[#6F7782]">
              {
                t.noResultsText
              }
            </p>

            <button
              type="button"
              onClick={
                resetFilters
              }
              className="mt-7 rounded-xl bg-[#F28C28] px-6 py-4 font-black"
            >
              {
                t.clearFilters
              }
            </button>

          </div>
        )}

      </div>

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