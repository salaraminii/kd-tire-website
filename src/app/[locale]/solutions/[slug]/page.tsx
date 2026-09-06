import type {
  Metadata,
} from "next";

import Image from "next/image";
import Link from "next/link";
import {
  notFound,
} from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";
import {
  commercialLandingPages,
  getCommercialLandingPage,
} from "@/data/commercialLandingPages";
import {
  SITE_CONFIG,
} from "@/config/site";

type PageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

const locales:
  TireLocale[] = [
  "fa",
  "en",
  "ar",
];

function getLocale(
  locale: string
): TireLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

export function generateStaticParams() {
  return locales.flatMap(
    (locale) =>
      commercialLandingPages.map(
        (page) => ({
          locale,
          slug: page.slug,
        })
      )
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {
    locale,
    slug,
  } = await params;

  const currentLocale =
    getLocale(locale);

  const page =
    getCommercialLandingPage(
      slug
    );

  if (!page) {
    return {};
  }

  const canonical =
    `${SITE_CONFIG.siteUrl}/${currentLocale}/solutions/${page.slug}`;

  const title =
    `${page.title[currentLocale]} | ${SITE_CONFIG.brandName}`;

  const description =
    page.description[
      currentLocale
    ];

  return {
    title,
    description,

    alternates: {
      canonical,
      languages: {
        fa:
          `${SITE_CONFIG.siteUrl}/fa/solutions/${page.slug}`,
        en:
          `${SITE_CONFIG.siteUrl}/en/solutions/${page.slug}`,
        ar:
          `${SITE_CONFIG.siteUrl}/ar/solutions/${page.slug}`,
        "x-default":
          `${SITE_CONFIG.siteUrl}/en/solutions/${page.slug}`,
      },
    },

    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName:
        SITE_CONFIG.brandName,
      locale:
        currentLocale === "fa"
          ? "fa_IR"
          : currentLocale === "ar"
            ? "ar"
            : "en_US",
      images: [
        {
          url:
            "/images/hero/rahvar-merged-hero.png",
          width: 1536,
          height: 1024,
          alt:
            page.title[
              currentLocale
            ],
        },
      ],
    },

    twitter: {
      card:
        "summary_large_image",
      title,
      description,
      images: [
        "/images/hero/rahvar-merged-hero.png",
      ],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview":
          "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

function getProducts(
  mode:
    | "315"
    | "axle"
    | "wholesale"
    | "service"
    | "bulk"
) {
  if (mode === "315") {
    return tirePatterns
      .filter((pattern) =>
        pattern.sizes.some(
          (size) =>
            size.includes(
              "315/80R22.5"
            )
        )
      )
      .slice(0, 6);
  }

  if (mode === "axle") {
    return tirePatterns
      .filter((pattern) =>
        [
          "DRIVE",
          "TRAILER",
          "MULTI_POSITION",
        ].includes(
          String(
            pattern.axleCode
          )
        )
      )
      .slice(0, 6);
  }

  if (mode === "service") {
    const matched =
      tirePatterns.filter(
        (pattern) => {
          const code =
            String(
              pattern.applicationCode
            ).toUpperCase();

          return (
            code.includes("LONG") ||
            code.includes("REGIONAL") ||
            code.includes("MIXED")
          );
        }
      );

    return (
      matched.length > 0
        ? matched
        : tirePatterns
    ).slice(0, 6);
  }

  return tirePatterns.slice(
    0,
    6
  );
}

const ui = {
  fa: {
    home: "خانه",
    solutions: "راهکارهای خرید",
    matched:
      "مدل‌های مرتبط از کاتالوگ",
    matchedText:
      "این بخش از دیتای فعلی کاتالوگ ساخته شده است. برای خرید نهایی، Variant و مشخصات رسمی همان مدل را بررسی کنید.",
    product:
      "مشاهده مشخصات",
    guide:
      "راهنمای فنی مرتبط",
    guideAction:
      "مطالعه راهنما",
    catalogue:
      "مشاهده کل کاتالوگ",
    quote:
      "درخواست قیمت عمده",
    wholesale:
      "شرایط فروش عمده",
    calculator:
      "محاسبه کانتینر",
    finalTitle:
      "برای سفارش واقعی، مشخصات را به RFQ تبدیل کنید",
    finalText:
      "مدل‌های موردنظر را در کاتالوگ بررسی کنید، Variant مناسب را انتخاب و درخواست قیمت را با تعداد موردنیاز ارسال کنید.",
  },
  en: {
    home: "Home",
    solutions:
      "Buyer Solutions",
    matched:
      "Relevant Catalogue Patterns",
    matchedText:
      "This selection is generated from the current catalogue data. Confirm the exact variant and official technical specification before purchasing.",
    product:
      "View Specifications",
    guide:
      "Related Technical Guide",
    guideAction:
      "Read the Guide",
    catalogue:
      "Browse Full Catalogue",
    quote:
      "Request Wholesale Quote",
    wholesale:
      "Wholesale Information",
    calculator:
      "Container Calculator",
    finalTitle:
      "Turn the shortlist into an RFQ",
    finalText:
      "Review the patterns in the catalogue, choose the appropriate technical variant and submit the required quantity for quotation.",
  },
  ar: {
    home: "الرئيسية",
    solutions:
      "حلول المشترين",
    matched:
      "نقشات مرتبطة من الكتالوج",
    matchedText:
      "يتم إنشاء هذا الاختيار من بيانات الكتالوج الحالية. أكد الخيار الدقيق والمواصفات الفنية الرسمية قبل الشراء.",
    product:
      "عرض المواصفات",
    guide:
      "دليل فني مرتبط",
    guideAction:
      "قراءة الدليل",
    catalogue:
      "عرض الكتالوج الكامل",
    quote:
      "طلب سعر الجملة",
    wholesale:
      "معلومات الجملة",
    calculator:
      "حاسبة الحاوية",
    finalTitle:
      "حوّل القائمة المختصرة إلى طلب سعر",
    finalText:
      "راجع النقشات في الكتالوج واختر الخيار الفني المناسب ثم أرسل الكمية المطلوبة للحصول على السعر.",
  },
} as const;

export default async function CommercialLandingPage({
  params,
}: PageProps) {
  const {
    locale,
    slug,
  } = await params;

  const currentLocale =
    getLocale(locale);

  const page =
    getCommercialLandingPage(
      slug
    );

  if (!page) {
    notFound();
  }

  const t =
    ui[currentLocale];

  const products =
    getProducts(
      page.productMode
    );

  const canonical =
    `${SITE_CONFIG.siteUrl}/${currentLocale}/solutions/${page.slug}`;

  const breadcrumbSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "BreadcrumbList",
    itemListElement: [
      {
        "@type":
          "ListItem",
        position: 1,
        name: t.home,
        item:
          `${SITE_CONFIG.siteUrl}/${currentLocale}`,
      },
      {
        "@type":
          "ListItem",
        position: 2,
        name: t.solutions,
        item: canonical,
      },
      {
        "@type":
          "ListItem",
        position: 3,
        name:
          page.title[
            currentLocale
          ],
        item: canonical,
      },
    ],
  };

  const webPageSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "WebPage",
    name:
      page.title[
        currentLocale
      ],
    description:
      page.description[
        currentLocale
      ],
    url: canonical,
    isPartOf: {
      "@type":
        "WebSite",
      name:
        SITE_CONFIG.brandName,
      url:
        SITE_CONFIG.siteUrl,
    },
  };

  const itemListSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "ItemList",
    itemListElement:
      products.map(
        (product, index) => ({
          "@type":
            "ListItem",
          position:
            index + 1,
          name:
            `${product.brand} ${product.model}`,
          url:
            `${SITE_CONFIG.siteUrl}/${currentLocale}/products/${product.slug}`,
        })
      ),
  };

  const productsFirst =
    page.productMode === "315";

  const productSection =
    products.length > 0 ? (
      <section className="border-y border-black/5 bg-white py-7 md:py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-xl font-black md:text-2xl">
                {t.matched}
              </h2>

              <p className="mt-1.5 text-[13px] leading-6 text-[#52606D]">
                {t.matchedText}
              </p>
            </div>

            <Link
              href={`/${currentLocale}/products`}
              className="inline-flex w-fit rounded-lg border border-[#0E1B2A]/10 bg-[#F7F4EE] px-3.5 py-2 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
            >
              {t.catalogue}
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(
              (product) => (
                <Link
                  key={product.slug}
                  href={`/${currentLocale}/products/${product.slug}`}
                  className="group flex min-h-[154px] gap-3 rounded-2xl border border-black/7 bg-[#F7F4EE] p-3 transition hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:bg-white hover:shadow-[0_10px_24px_rgba(14,27,42,0.07)]"
                >
                  <div className="relative h-[126px] w-[112px] shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={product.image}
                      alt={product.alt[currentLocale]}
                      fill
                      sizes="112px"
                      className="object-contain p-2.5"
                    />
                  </div>

                  <div className="min-w-0 py-1">
                    <p className="text-[10px] font-black tracking-[0.12em] text-[#F28C28]">
                      {product.brand}
                    </p>

                    <h3 className="mt-1 text-base font-black text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                      {product.model}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-[#52606D]">
                      {product.axle[currentLocale]} · {product.application[currentLocale]}
                    </p>

                    <p className="mt-2 text-[11px] font-black text-[#0E1B2A]">
                      {t.product} →
                    </p>
                  </div>
                </Link>
              )
            )}
          </div>

        </div>
      </section>
    ) : null;

  const informationSection = (
    <section className="py-7 md:py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">

        <div
          className={
            page.sections.length > 1
              ? "grid gap-4 lg:grid-cols-2"
              : "grid gap-4"
          }
        >
          {page.sections.map(
            (
              section,
              index
            ) => (
              <div
                key={
                  section.heading[
                    currentLocale
                  ]
                }
                className="rounded-2xl border border-black/6 bg-white p-5 shadow-[0_8px_24px_rgba(14,27,42,0.035)] md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-black leading-tight md:text-2xl">
                    {section.heading[currentLocale]}
                  </h2>

                  <span className="shrink-0 rounded-full bg-[#14757A]/8 px-2.5 py-1 text-[10px] font-black tracking-[0.08em] text-[#14757A]">
                    0{index + 1}
                  </span>
                </div>

                {section.paragraphs.length > 0 && (
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map(
                      (
                        paragraph,
                        paragraphIndex
                      ) => (
                        <p
                          key={paragraphIndex}
                          className="text-[13px] leading-6 text-[#52606D] md:text-sm"
                        >
                          {paragraph[currentLocale]}
                        </p>
                      )
                    )}
                  </div>
                )}

                {section.bullets &&
                  section.bullets.length > 0 && (
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {section.bullets.map(
                        (
                          bullet,
                          bulletIndex
                        ) => (
                          <li
                            key={bulletIndex}
                            className="flex min-h-[52px] items-start gap-2.5 rounded-xl border border-black/4 bg-[#F7F4EE] px-3 py-2.5 text-[12px] font-bold leading-5 text-[#334155]"
                          >
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]" />
                            <span>
                              {bullet[currentLocale]}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  )}
              </div>
            )
          )}
        </div>

      </div>
    </section>
  );

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              webPageSchema
            ),
        }}
      />

      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                itemListSchema
              ),
          }}
        />
      )}

      <Header />

      {/* Compact commercial hero */}
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-7 pt-[88px] text-white md:pb-8 md:pt-[96px]">

        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#14757A]/18 blur-[95px]" />
        <div className="absolute -bottom-32 left-8 h-56 w-56 rounded-full bg-[#F28C28]/10 blur-[95px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-black text-white/42"
          >
            <Link
              href={`/${currentLocale}`}
              className="transition hover:text-[#F28C28]"
            >
              {t.home}
            </Link>

            <span className="text-white/18">
              /
            </span>

            <span className="text-white/62">
              {t.solutions}
            </span>
          </nav>

          <div className="mt-4 max-w-4xl">

            <p className="text-[11px] font-black tracking-[0.15em] text-[#F28C28] sm:text-xs">
              {page.eyebrow[currentLocale]}
            </p>

            <h1 className="mt-2.5 text-[32px] font-black leading-[1.13] sm:text-[40px] md:text-[46px]">
              {page.title[currentLocale]}
            </h1>

            <p className="mt-3 max-w-3xl text-[13px] leading-6 text-white/68 md:text-sm">
              {page.description[currentLocale]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href={`/${currentLocale}/products`}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#F28C28] px-4.5 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
              >
                {t.catalogue}
              </Link>

              <Link
                href={`/${currentLocale}/quote`}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-white/18 bg-white/5 px-4.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.quote}
              </Link>
            </div>

          </div>

        </div>

      </section>

      <article>

        {/* Short intro */}
        <section className="border-b border-black/5 bg-white py-5 md:py-6">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <p className="max-w-4xl text-[13px] leading-7 text-[#334155] md:text-sm">
                {page.intro[currentLocale]}
              </p>

              <div className="hidden h-10 w-px bg-black/8 lg:block" />
            </div>
          </div>
        </section>

        {productsFirst && productSection}

        {informationSection}

        {!productsFirst && productSection}

        {page.primaryGuideSlug && (
          <section className="border-t border-black/5 bg-white py-6">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">

              <div className="rounded-2xl border border-[#14757A]/14 bg-[#14757A]/6 px-4 py-4 md:flex md:items-center md:justify-between md:gap-6 md:px-5">

                <div>
                  <p className="text-[10px] font-black tracking-[0.13em] text-[#14757A]">
                    {t.guide}
                  </p>

                  <p className="mt-1.5 text-[13px] font-bold leading-6 text-[#334155]">
                    {page.title[currentLocale]}
                  </p>
                </div>

                <Link
                  href={`/${currentLocale}/guides/${page.primaryGuideSlug}`}
                  className="mt-3 inline-flex rounded-lg bg-[#14757A] px-4 py-2.5 text-xs font-black text-white transition hover:opacity-90 md:mt-0"
                >
                  {t.guideAction}
                </Link>

              </div>

            </div>
          </section>
        )}

        {/* Final conversion CTA */}
        <section className="bg-[#0E1B2A] py-7 text-white md:py-8">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">

            <div className="md:flex md:items-center md:justify-between md:gap-8">

              <div className="max-w-2xl">
                <h2 className="text-xl font-black md:text-2xl">
                  {t.finalTitle}
                </h2>

                <p className="mt-1.5 text-[13px] leading-6 text-white/56">
                  {t.finalText}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5 md:mt-0 md:justify-end">
                <Link
                  href={`/${currentLocale}/wholesale`}
                  className="rounded-lg border border-white/14 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  {t.wholesale}
                </Link>

                {page.productMode === "bulk" && (
                  <Link
                    href={`/${currentLocale}/container-calculator`}
                    className="rounded-lg border border-white/14 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
                  >
                    {t.calculator}
                  </Link>
                )}

                <Link
                  href={`/${currentLocale}/quote`}
                  className="rounded-lg bg-[#F28C28] px-4 py-2.5 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
                >
                  {t.quote}
                </Link>
              </div>

            </div>

          </div>
        </section>

      </article>

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}
