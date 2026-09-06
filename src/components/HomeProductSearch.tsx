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
};

const copy = {
  fa: {
    placeholder:
      "جستجو بر اساس سایز، مدل یا برند؛ مثال 315/80R22.5 یا CP157",
    button: "جستجو",
  },
  en: {
    placeholder:
      "Search by size, model or brand; e.g. 315/80R22.5 or CP157",
    button: "Search",
  },
  ar: {
    placeholder:
      "ابحث بالمقاس أو الموديل أو العلامة؛ مثال 315/80R22.5 أو CP157",
    button: "بحث",
  },
} as const;

function normalize(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
}

export default function HomeProductSearch({
  locale,
  patterns,
}: Props) {
  const router = useRouter();

  const [query, setQuery] =
    useState("");

  const normalized =
    normalize(query);

  const t = copy[locale];

  const suggestions =
    useMemo(() => {
      if (normalized.length < 2) {
        return [];
      }

      return patterns
        .filter((pattern) => {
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
        })
        .slice(0, 5);
    }, [normalized, patterns]);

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

    const allSizes =
      patterns.flatMap(
        (pattern) =>
          pattern.sizes
      );

    const exactSize =
      allSizes.find(
        (size) =>
          normalize(size) ===
          normalized
      );

    if (exactSize) {
      router.push(
        `/${locale}/products?size=${encodeURIComponent(
          exactSize
        )}`
      );
      return;
    }

    const exactPattern =
      patterns.find(
        (pattern) =>
          normalize(
            pattern.model
          ) === normalized ||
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
          ) === normalized
      );

    if (exactBrand) {
      router.push(
        `/${locale}/products?brand=${encodeURIComponent(
          exactBrand.brand
        )}`
      );
      return;
    }

    if (suggestions[0]) {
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
    <form
      onSubmit={submit}
      className="relative"
    >
      <div className="flex overflow-hidden rounded-xl border border-[#0E1B2A]/8 bg-white shadow-[0_10px_28px_rgba(14,27,42,0.07)] transition focus-within:border-[#F28C28]/60 focus-within:shadow-[0_12px_34px_rgba(242,140,40,0.10)]">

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
            className="h-11 w-full bg-transparent pe-4 ps-10 text-left text-[13px] font-bold text-[#0E1B2A] outline-none placeholder:font-normal placeholder:text-[#818B96]"
          />

          {query.trim() &&
            suggestions.length >
              0 && (
              <div className="absolute inset-x-0 top-[52px] z-50 overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_18px_50px_rgba(14,27,42,0.18)]">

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
                        <strong className="block text-sm text-[#0E1B2A]">
                          {
                            pattern.model
                          }
                        </strong>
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
          className="shrink-0 bg-[#F28C28] px-5 text-[13px] font-black text-[#0E1B2A] transition hover:bg-[#FF9B35] hover:font-extrabold"
        >
          {t.button}
        </button>

      </div>
    </form>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="absolute start-3.5 top-1/2 h-[15px] w-[15px] -translate-y-1/2 text-[#75808C]"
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
