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

      <section className="relative overflow-hidden bg-[#0E1B2A] pb-10 pt-[92px] text-white md:pb-12 md:pt-28">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#14757A]/22 blur-[110px]" />
        <div className="absolute -bottom-40 left-10 h-72 w-72 rounded-full bg-[#F28C28]/12 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-black text-white/48"
          >
            <Link
              href={`/${currentLocale}`}
              className="transition hover:text-[#F28C28]"
            >
              {t.home}
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-white/68">
              {t.solutions}
            </span>
          </nav>

          <div className="mt-6 max-w-4xl">
            <p className="text-xs font-black tracking-[0.16em] text-[#F28C28] sm:text-sm">
              {page.eyebrow[currentLocale]}
            </p>

            <h1 className="mt-3 text-[38px] font-black leading-[1.12] sm:text-5xl md:text-[56px]">
              {page.title[currentLocale]}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/72 md:text-base">
              {page.description[currentLocale]}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/${currentLocale}/products`}
                className="inline-flex min-h-[48px] items-center rounded-lg bg-[#F28C28] px-5 text-sm font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
              >
                {t.catalogue}
              </Link>

              <Link
                href={`/${currentLocale}/quote`}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.quote}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <article>
        <section className="bg-white py-8 md:py-10">
          <div className="mx-auto max-w-4xl px-6">
            <p className="text-[15px] leading-8 text-[#334155] md:text-base">
              {page.intro[currentLocale]}
            </p>
          </div>
        </section>

        <section className="py-9 md:py-12">
          <div className="mx-auto max-w-4xl space-y-8 px-6">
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
                  className="rounded-[20px] border border-black/6 bg-white p-5 md:p-7"
                >
                  <p className="text-[11px] font-black tracking-[0.14em] text-[#14757A]">
                    0{index + 1}
                  </p>

                  <h2 className="mt-2 text-2xl font-black leading-tight md:text-3xl">
                    {section.heading[currentLocale]}
                  </h2>

                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map(
                      (
                        paragraph,
                        paragraphIndex
                      ) => (
                        <p
                          key={
                            paragraphIndex
                          }
                          className="text-sm leading-7 text-[#52606D] md:text-[15px]"
                        >
                          {paragraph[currentLocale]}
                        </p>
                      )
                    )}
                  </div>

                  {section.bullets &&
                    section.bullets.length > 0 && (
                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {section.bullets.map(
                          (
                            bullet,
                            bulletIndex
                          ) => (
                            <li
                              key={
                                bulletIndex
                              }
                              className="flex gap-2.5 rounded-xl bg-[#F7F4EE] px-3.5 py-3 text-sm font-bold leading-6 text-[#334155]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]" />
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
        </section>

        {products.length > 0 && (
          <section className="border-y border-black/5 bg-white py-9 md:py-11">
            <div className="mx-auto max-w-7xl px-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-black md:text-3xl">
                  {t.matched}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#52606D]">
                  {t.matchedText}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map(
                  (product) => (
                    <Link
                      key={product.slug}
                      href={`/${currentLocale}/products/${product.slug}`}
                      className="group rounded-2xl border border-black/7 bg-[#F7F4EE] p-3.5 transition hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:shadow-[0_12px_30px_rgba(14,27,42,0.08)]"
                    >
                      <div className="relative h-40 overflow-hidden rounded-xl bg-white">
                        <Image
                          src={product.image}
                          alt={product.alt[currentLocale]}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain p-3"
                        />
                      </div>

                      <div className="mt-3">
                        <p className="text-[10px] font-black tracking-[0.13em] text-[#F28C28]">
                          {product.brand}
                        </p>

                        <h3 className="mt-1 text-lg font-black transition group-hover:text-[#F28C28]">
                          {product.model}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-[#52606D]">
                          {product.axle[currentLocale]} · {product.application[currentLocale]}
                        </p>

                        <p className="mt-3 text-xs font-black">
                          {t.product} →
                        </p>
                      </div>
                    </Link>
                  )
                )}
              </div>
            </div>
          </section>
        )}

        {page.primaryGuideSlug && (
          <section className="bg-[#F7F4EE] py-8 md:py-10">
            <div className="mx-auto max-w-4xl px-6">
              <div className="rounded-[20px] border border-[#14757A]/16 bg-[#14757A]/7 p-5 md:flex md:items-center md:justify-between md:gap-6 md:p-6">
                <div>
                  <p className="text-[11px] font-black tracking-[0.14em] text-[#14757A]">
                    {t.guide}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#334155]">
                    {page.title[currentLocale]}
                  </p>
                </div>

                <Link
                  href={`/${currentLocale}/guides/${page.primaryGuideSlug}`}
                  className="mt-4 inline-flex rounded-lg bg-[#14757A] px-4 py-2.5 text-xs font-black text-white md:mt-0"
                >
                  {t.guideAction}
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="bg-[#0E1B2A] py-9 text-white md:py-11">
          <div className="mx-auto max-w-7xl px-6">
            <div className="md:flex md:items-center md:justify-between md:gap-10">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-black md:text-3xl">
                  {t.finalTitle}
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/58">
                  {t.finalText}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 md:mt-0 md:justify-end">
                <Link
                  href={`/${currentLocale}/wholesale`}
                  className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  {t.wholesale}
                </Link>

                {page.productMode === "bulk" && (
                  <Link
                    href={`/${currentLocale}/container-calculator`}
                    className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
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
