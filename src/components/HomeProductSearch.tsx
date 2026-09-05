"use client";

import {
  FormEvent,
  useMemo,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import type {
  TireLocale,
} from "@/data/tires";

type SearchPattern = {
  slug: string;
  brand: string;
  model: string;
  sizes: string[];
};

type Props = {
  locale: TireLocale;
  patterns: SearchPattern[];
  quickSizes: string[];
};

const copy = {
  fa: {
    label:
      "جستجوی سریع محصول",
    placeholder:
      "سایز یا مدل را وارد کنید؛ مثال 315/80R22.5 یا CP157",
    button:
      "جستجو",
    quick:
      "سایزهای پرتقاضا",
    noResult:
      "مدل یا سایز دقیقی پیدا نشد؛ کاتالوگ کامل باز می‌شود.",
  },

  en: {
    label:
      "Quick Product Search",
    placeholder:
      "Search size or model, e.g. 315/80R22.5 or CP157",
    button:
      "Search",
    quick:
      "Popular Sizes",
    noResult:
      "No exact size or model found; the full catalogue will open.",
  },

  ar: {
    label:
      "بحث سريع عن المنتج",
    placeholder:
      "ابحث بالمقاس أو الموديل مثل 315/80R22.5 أو CP157",
    button:
      "بحث",
    quick:
      "المقاسات الشائعة",
    noResult:
      "لم يتم العثور على تطابق دقيق؛ سيتم فتح الكتالوج الكامل.",
  },
} as const;

function normalize(
  value: string
) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
}

export default function HomeProductSearch({
  locale,
  patterns,
  quickSizes,
}: Props) {
  const router =
    useRouter();

  const t =
    copy[locale];

  const [
    query,
    setQuery,
  ] = useState("");

  const normalized =
    normalize(query);

  const suggestions =
    useMemo(() => {
      if (
        normalized.length < 2
      ) {
        return [];
      }

      return patterns
        .filter(
          (pattern) => {
            const haystack =
              normalize(
                [
                  pattern.brand,
                  pattern.model,
                  ...pattern.sizes,
                ].join(" ")
              );

            return haystack.includes(
              normalized
            );
          }
        )
        .slice(0, 6);
    }, [
      normalized,
      patterns,
    ]);

  function goToSize(
    size: string
  ) {
    router.push(
      `/${locale}/products?size=${encodeURIComponent(
        size
      )}`
    );
  }

  function goToPattern(
    slug: string
  ) {
    router.push(
      `/${locale}/products?pattern=${encodeURIComponent(
        slug
      )}`
    );
  }

  function submit(
    event: FormEvent
  ) {
    event.preventDefault();

    const raw =
      query.trim();

    if (!raw) {
      router.push(
        `/${locale}/products`
      );
      return;
    }

    const exactSize =
      quickSizes.find(
        (size) =>
          normalize(size) ===
          normalized
      ) ||
      patterns
        .flatMap(
          (pattern) =>
            pattern.sizes
        )
        .find(
          (size) =>
            normalize(size) ===
            normalized
        );

    if (exactSize) {
      goToSize(
        exactSize
      );
      return;
    }

    const exactPattern =
      patterns.find(
        (pattern) =>
          normalize(
            pattern.model
          ) ===
            normalized ||
          normalize(
            pattern.slug
          ) === normalized
      );

    if (exactPattern) {
      goToPattern(
        exactPattern.slug
      );
      return;
    }

    const exactBrand =
      patterns.find(
        (pattern) =>
          normalize(
            pattern.brand
          ) ===
          normalized
      );

    if (exactBrand) {
      router.push(
        `/${locale}/products?brand=${encodeURIComponent(
          exactBrand.brand
        )}`
      );
      return;
    }

    if (
      suggestions.length > 0
    ) {
      goToPattern(
        suggestions[0].slug
      );
      return;
    }

    router.push(
      `/${locale}/products`
    );
  }

  return (
    <div className="rounded-[18px] border border-black/5 bg-white p-3.5 shadow-[0_16px_44px_rgba(14,27,42,0.10)] sm:p-4">

      <form
        onSubmit={submit}
        className="relative"
      >

        <label className="mb-1.5 block text-[10px] font-black tracking-[0.08em] text-[#14757A]">
          {t.label}
        </label>

        <div className="flex flex-col gap-2 sm:flex-row">

          <div className="relative min-w-0 flex-1">

            <SearchIcon />

            <input
              value={query}
              onChange={(
                event
              ) =>
                setQuery(
                  event.target.value
                )
              }
              dir="ltr"
              autoComplete="off"
              placeholder={
                t.placeholder
              }
              className="min-h-[44px] w-full rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] py-2.5 pe-4 ps-10 text-left text-[13px] font-bold text-[#0E1B2A] outline-none transition placeholder:font-normal placeholder:text-[#75808C] focus:border-[#F28C28] focus:bg-white focus:ring-4 focus:ring-[#F28C28]/10"
            />

            {query.trim() &&
              suggestions.length >
                0 && (
                <div className="absolute inset-x-0 top-[49px] z-40 overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_16px_44px_rgba(14,27,42,0.15)]">

                  {suggestions.map(
                    (
                      pattern
                    ) => (
                      <button
                        key={
                          pattern.slug
                        }
                        type="button"
                        onClick={() =>
                          goToPattern(
                            pattern.slug
                          )
                        }
                        className="flex w-full items-center justify-between gap-3 border-b border-black/5 px-4 py-3 text-start transition last:border-0 hover:bg-[#F7F4EE]"
                      >

                        <span>
                          <span className="block text-sm font-black text-[#0E1B2A]">
                            {
                              pattern.model
                            }
                          </span>

                          <span className="mt-0.5 block text-[10px] font-bold text-[#6F7782]">
                            {
                              pattern.brand
                            }
                          </span>
                        </span>

                        <span
                          dir="ltr"
                          className="text-[10px] font-black text-[#14757A]"
                        >
                          {
                            pattern.sizes[0]
                          }
                        </span>

                      </button>
                    )
                  )}

                </div>
              )}

          </div>

          <button
            type="submit"
            className="min-h-[44px] shrink-0 rounded-xl bg-[#F28C28] px-5 text-[13px] font-black text-[#0E1B2A] shadow-[0_8px_20px_rgba(242,140,40,0.16)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
          >
            {t.button}
          </button>

        </div>

      </form>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">

        <span className="me-1 text-[10px] font-bold text-[#7A8592]">
          {t.quick}
        </span>

        {quickSizes.map(
          (size) => (
            <button
              key={size}
              type="button"
              dir="ltr"
              onClick={() =>
                goToSize(size)
              }
              className="rounded-lg border border-[#0E1B2A]/8 bg-[#F7F4EE] px-2.5 py-1.5 text-[10px] font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
            >
              {size}
            </button>
          )
        )}

      </div>

    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#75808C]"
    >
      <circle
        cx="11"
        cy="11"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m16 16 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
