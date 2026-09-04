import Image from "next/image";
import Link from "next/link";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

type Props = {
  locale: TireLocale;
};

const text = {
  fa: {
    eyebrow: "برندهای موجود",
    title: "برندهای لاستیک کامیون",
    description:
      "برندهای موجود در KD Tire را بررسی کنید و مستقیماً وارد مدل‌ها، سایزها و مشخصات فنی هر برند شوید.",
    patterns: "مدل",
    variants: "Variant",
    sizes: "سایز",
    viewBrand: "مشاهده برند",
    viewAll: "مشاهده همه برندها",
  },

  en: {
    eyebrow: "Available Brands",
    title: "Truck Tire Brands",
    description:
      "Explore truck tire brands available through KD Tire and access their patterns, sizes and technical variants.",
    patterns: "Patterns",
    variants: "Variants",
    sizes: "Sizes",
    viewBrand: "View Brand",
    viewAll: "View All Brands",
  },

  ar: {
    eyebrow: "العلامات المتاحة",
    title: "علامات إطارات الشاحنات",
    description:
      "استعرض علامات إطارات الشاحنات المتاحة لدى KD Tire وشاهد الأنماط والمقاسات والخيارات الفنية لكل علامة.",
    patterns: "أنماط",
    variants: "خيارات",
    sizes: "مقاسات",
    viewBrand: "عرض العلامة",
    viewAll: "عرض جميع العلامات",
  },
};

export default function BrandOverview({
  locale,
}: Props) {
  const t = text[locale];

  const brands = Array.from(
    new Set(
      tirePatterns.map(
        (pattern) =>
          pattern.brand
      )
    )
  ).sort();

  const brandData =
    brands.map((brand) => {
      const patterns =
        tirePatterns.filter(
          (pattern) =>
            pattern.brand === brand
        );

      const variantCount =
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

      return {
        brand,

        slug:
          brand.toLowerCase(),

        patternCount:
          patterns.length,

        variantCount,

        sizeCount:
          sizes.length,

        image:
          patterns[0]?.image || "",
      };
    });

  return (
    <section className="bg-white py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">

          <div className="max-w-3xl">

            <p className="text-sm font-black text-[#14757A]">
              {t.eyebrow}
            </p>

            <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
              {t.title}
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#6F7782]">
              {t.description}
            </p>

          </div>

          <Link
            href={`/${locale}/brands`}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-5 py-3 text-sm font-black transition hover:border-[#F28C28] hover:text-[#F28C28]"
          >
            {t.viewAll}

            <span
              className={
                locale === "en"
                  ? ""
                  : "rotate-180"
              }
            >
              →
            </span>
          </Link>

        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {brandData.map(
            (brand) => (
              <Link
                key={brand.brand}
                href={`/${locale}/brands/${brand.slug}`}
                className="group overflow-hidden rounded-[28px] border border-black/5 bg-[#F7F4EE] shadow-[0_14px_45px_rgba(14,27,42,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(14,27,42,0.12)]"
              >

                <div className="relative h-[260px] overflow-hidden bg-gradient-to-b from-[#1A2A38] to-[#0D161E]">

                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

                  {brand.image && (
                    <Image
                      src={brand.image}
                      alt={`${brand.brand} truck tires`}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-contain p-8 transition duration-500 group-hover:scale-110"
                    />
                  )}

                </div>

                <div className="p-7">

                  <p className="text-xs font-black tracking-[0.18em] text-[#14757A]">
                    TRUCK TIRE BRAND
                  </p>

                  <h3 className="mt-2 text-3xl font-black">
                    {brand.brand}
                  </h3>

                  <div className="mt-6 grid grid-cols-3 gap-2">

                    <div className="rounded-xl bg-white p-3 text-center">

                      <p className="text-lg font-black">
                        {
                          brand.patternCount
                        }
                      </p>

                      <p className="mt-1 text-[11px] text-[#6F7782]">
                        {t.patterns}
                      </p>

                    </div>

                    <div className="rounded-xl bg-white p-3 text-center">

                      <p className="text-lg font-black">
                        {
                          brand.variantCount
                        }
                      </p>

                      <p className="mt-1 text-[11px] text-[#6F7782]">
                        {t.variants}
                      </p>

                    </div>

                    <div className="rounded-xl bg-white p-3 text-center">

                      <p className="text-lg font-black">
                        {
                          brand.sizeCount
                        }
                      </p>

                      <p className="mt-1 text-[11px] text-[#6F7782]">
                        {t.sizes}
                      </p>

                    </div>

                  </div>

                  <div className="mt-6 flex items-center justify-between font-black">

                    <span>
                      {t.viewBrand}
                    </span>

                    <span
                      className={`text-[#F28C28] transition group-hover:translate-x-1 ${
                        locale === "en"
                          ? ""
                          : "rotate-180"
                      }`}
                    >
                      →
                    </span>

                  </div>

                </div>

              </Link>
            )
          )}

        </div>

      </div>

    </section>
  );
}