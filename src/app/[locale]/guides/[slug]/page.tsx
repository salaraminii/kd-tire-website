import type {
  Metadata,
} from "next";

import Link from "next/link";
import {
  notFound,
} from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {SITE_CONFIG} from "@/config/site";
import {
  getGuideBySlug,
  tireGuides,
  type GuideLocale,
} from "@/data/guides";

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

function getLocale(
  locale: string
): GuideLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

const ui = {
  fa: {
    back:
      "همه راهنماها",
    products:
      "مشاهده محصولات مرتبط",
    catalogue:
      "کاتالوگ محصولات",
    note:
      "برای تصمیم خرید، مشخصات Variant و کاتالوگ رسمی تولیدکننده را مبنا قرار دهید.",

    home:
      "خانه",

    guides:
      "راهنماها",

    moreGuides:
      "راهنماهای مرتبط",

    moreGuidesText:
      "برای تکمیل بررسی فنی، راهنماهای مرتبط زیر را نیز ببینید.",

    quote:
      "درخواست قیمت عمده",
  },

  en: {
    back:
      "All Guides",
    products:
      "View Related Products",
    catalogue:
      "Product Catalogue",
    note:
      "For purchasing decisions, use the exact variant specification and the manufacturer’s official catalogue as the source of truth.",

    home:
      "Home",

    guides:
      "Guides",

    moreGuides:
      "Related Guides",

    moreGuidesText:
      "Continue the technical research with these related truck tire guides.",

    quote:
      "Request Wholesale Quote",
  },

  ar: {
    back:
      "كل الأدلة",
    products:
      "عرض المنتجات ذات الصلة",
    catalogue:
      "كتالوج المنتجات",
    note:
      "عند اتخاذ قرار الشراء، اعتمد مواصفات الخيار الفني الدقيق والكتالوج الرسمي للشركة المصنعة.",

    home:
      "الرئيسية",

    guides:
      "الأدلة",

    moreGuides:
      "أدلة ذات صلة",

    moreGuidesText:
      "أكمل البحث الفني من خلال هذه الأدلة المرتبطة بإطارات الشاحنات.",

    quote:
      "طلب سعر الجملة",
  },
} as const;

export function generateStaticParams() {
  return [
    "fa",
    "en",
    "ar",
  ].flatMap(
    (locale) =>
      tireGuides.map(
        (guide) => ({
          locale,
          slug:
            guide.slug,
        })
      )
  );
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {
    locale,
    slug,
  } = await params;

  const currentLocale =
    getLocale(locale);

  const guide =
    getGuideBySlug(slug);

  if (!guide) {
    return {
      title:
        `Guide Not Found | ${SITE_CONFIG.brandName}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title =
    `${guide.title[currentLocale]} | ${SITE_CONFIG.brandName}`;

  const description =
    guide.description[
      currentLocale
    ];

  const canonical =
    `/${currentLocale}/guides/${guide.slug}`;

  return {
    title: {
      absolute: title,
    },

    description,

    alternates: {
      canonical,

      languages: {
        fa:
          `/fa/guides/${guide.slug}`,
        en:
          `/en/guides/${guide.slug}`,
        ar:
          `/ar/guides/${guide.slug}`,
        "x-default":
          `/en/guides/${guide.slug}`,
      },
    },

    openGraph: {
      type: "article",
      siteName:
        SITE_CONFIG.brandName,
      title,
      description,
      url: canonical,
    },

    twitter: {
      card:
        "summary_large_image",
      title,
      description,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function GuidePage({
  params,
}: Props) {
  const {
    locale,
    slug,
  } = await params;

  const currentLocale =
    getLocale(locale);

  const guide =
    getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const t =
    ui[currentLocale];

  const relatedGuides =
    tireGuides
      .filter(
        (candidate) =>
          candidate.slug !==
          guide.slug
      )
      .slice(0, 3);

  const canonicalUrl =
    `${SITE_CONFIG.siteUrl}/${currentLocale}/guides/${guide.slug}`;

  const articleSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "Article",
    headline:
      guide.title[
        currentLocale
      ],
    description:
      guide.description[
        currentLocale
      ],
    inLanguage:
      currentLocale === "fa"
        ? "fa-IR"
        : currentLocale === "ar"
          ? "ar"
          : "en",
    mainEntityOfPage:
      canonicalUrl,
    publisher: {
      "@type":
        "Organization",
      name:
        SITE_CONFIG.brandName,
      url:
        SITE_CONFIG.siteUrl,
    },
  };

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
        name:
          SITE_CONFIG.brandName,
        item:
          `${SITE_CONFIG.siteUrl}/${currentLocale}`,
      },
      {
        "@type":
          "ListItem",
        position: 2,
        name:
          currentLocale === "fa"
            ? "راهنماها"
            : currentLocale === "ar"
              ? "الأدلة"
              : "Guides",
        item:
          `${SITE_CONFIG.siteUrl}/${currentLocale}/guides`,
      },
      {
        "@type":
          "ListItem",
        position: 3,
        name:
          guide.title[
            currentLocale
          ],
        item:
          canonicalUrl,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              articleSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <Header />

      <article>

        <header className="bg-[#0E1B2A] pb-12 pt-28 text-white">

          <div className="mx-auto max-w-4xl px-6">

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-black text-white/50"
            >
              <Link
                href={`/${currentLocale}`}
                className="transition hover:text-[#F28C28]"
              >
                {t.home}
              </Link>

              <span className="text-white/25">/</span>

              <Link
                href={`/${currentLocale}/guides`}
                className="transition hover:text-[#F28C28]"
              >
                {t.guides}
              </Link>

              <span className="text-white/25">/</span>

              <span className="text-white/75">
                {guide.title[currentLocale]}
              </span>
            </nav>

            <p className="mt-6 text-[10px] font-black tracking-[0.12em] text-[#F28C28]">
              {
                guide.eyebrow[
                  currentLocale
                ]
              }
            </p>

            <h1 className="mt-2 text-4xl font-black leading-tight md:text-5xl">
              {
                guide.title[
                  currentLocale
                ]
              }
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 md:text-[15px]">
              {
                guide.description[
                  currentLocale
                ]
              }
            </p>

          </div>

        </header>

        <div className="mx-auto max-w-4xl px-6 py-10 md:py-12">

          <div className="space-y-9">

            {guide.sections.map(
              (
                section,
                index
              ) => (
                <section
                  key={index}
                  className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_10px_30px_rgba(14,27,42,0.04)] md:p-6"
                >

                  <h2 className="text-2xl font-black leading-9">
                    {
                      section.heading[
                        currentLocale
                      ]
                    }
                  </h2>

                  <div className="mt-3 space-y-3">

                    {section.paragraphs.map(
                      (
                        paragraph,
                        paragraphIndex
                      ) => (
                        <p
                          key={
                            paragraphIndex
                          }
                          className="text-sm leading-8 text-[#52606D] md:text-[15px]"
                        >
                          {
                            paragraph[
                              currentLocale
                            ]
                          }
                        </p>
                      )
                    )}

                  </div>

                  {section.bullets &&
                    section.bullets
                      .length >
                      0 && (
                      <ul className="mt-4 grid gap-2.5">

                        {section.bullets.map(
                          (
                            bullet,
                            bulletIndex
                          ) => (
                            <li
                              key={
                                bulletIndex
                              }
                              className="flex gap-3 rounded-xl bg-[#F7F4EE] px-4 py-3 text-sm leading-7 text-[#33404D]"
                            >
                              <span className="font-black text-[#F28C28]">
                                ✓
                              </span>

                              <span>
                                {
                                  bullet[
                                    currentLocale
                                  ]
                                }
                              </span>
                            </li>
                          )
                        )}

                      </ul>
                    )}

                </section>
              )
            )}

          </div>

          <aside className="mt-8 rounded-[20px] bg-[#0E1B2A] p-5 text-white md:p-6">

            <p className="text-sm leading-7 text-white/60">
              {t.note}
            </p>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">

              <Link
                href={
                  guide.relatedProductQuery
                    ? `/${currentLocale}/products?${guide.relatedProductQuery}`
                    : `/${currentLocale}/products`
                }
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F28C28] px-5 text-xs font-black text-[#0E1B2A]"
                style={{
                  color: "#0E1B2A",
                  WebkitTextFillColor:
                    "#0E1B2A",
                }}
              >
                {guide.relatedProductQuery
                  ? t.products
                  : t.catalogue}
              </Link>

              <Link
                href={`/${currentLocale}/contact`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-xs font-black text-white"
                style={{
                  color: "#ffffff",
                  WebkitTextFillColor:
                    "#ffffff",
                }}
              >
                {currentLocale === "fa"
                  ? "مشاوره خرید عمده"
                  : currentLocale === "ar"
                    ? "استشارة شراء بالجملة"
                    : "Wholesale Buying Support"}
              </Link>

              <Link
                href={`/${currentLocale}/quote`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#F28C28]/60 bg-[#F28C28]/10 px-5 text-xs font-black text-[#F28C28]"
              >
                {t.quote}
              </Link>

            </div>

          </aside>

        </div>

        <section className="border-t border-black/5 bg-white py-8 md:py-10">
          <div className="mx-auto max-w-4xl px-6">

            <h2 className="text-2xl font-black text-[#0E1B2A]">
              {t.moreGuides}
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#52606D]">
              {t.moreGuidesText}
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {relatedGuides.map(
                (related) => (
                  <Link
                    key={related.slug}
                    href={`/${currentLocale}/guides/${related.slug}`}
                    className="group rounded-2xl border border-black/7 bg-[#F7F4EE] p-4 transition hover:border-[#F28C28]/45 hover:bg-white"
                  >
                    <p className="text-[10px] font-black tracking-[0.1em] text-[#14757A]">
                      {related.eyebrow[currentLocale]}
                    </p>

                    <h3 className="mt-2 text-[15px] font-black leading-6 text-[#0E1B2A] transition group-hover:text-[#F28C28]">
                      {related.title[currentLocale]}
                    </h3>
                  </Link>
                )
              )}
            </div>

          </div>
        </section>

      </article>

      <Footer
        locale={currentLocale}
      />

    </main>
  );
}
