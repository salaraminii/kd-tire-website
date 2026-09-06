import type {
  Metadata,
} from "next";

import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {SITE_CONFIG} from "@/config/site";
import {
  tireGuides,
  type GuideLocale,
} from "@/data/guides";

type Props = {
  params: Promise<{
    locale: string;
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

const copy = {
  fa: {
    eyebrow:
      "مرکز راهنمای لاستیک کامیون",
    title:
      "راهنماهای فنی و خرید عمده لاستیک کامیون",
    description:
      "محتوای کاربردی برای مقایسه سایزها، موقعیت محور، مشخصات فنی، نوع سرویس و برنامه‌ریزی سفارش عمده.",
    read:
      "مطالعه راهنما",

    buyerTitle:
      "بعد از مطالعه، محصول مناسب را پیدا کنید",

    buyerText:
      "از راهنماهای فنی برای محدود کردن انتخاب استفاده کنید و سپس کاتالوگ محصولات، شرایط فروش عمده یا درخواست قیمت را بررسی کنید.",

    products:
      "مشاهده محصولات",

    wholesale:
      "فروش عمده",

    quote:
      "درخواست قیمت",
  },

  en: {
    eyebrow:
      "Truck Tire Knowledge Center",
    title:
      "Truck Tire Technical & Wholesale Buying Guides",
    description:
      "Practical resources for comparing sizes, axle positions, technical specifications, service applications and wholesale order planning.",
    read:
      "Read Guide",

    buyerTitle:
      "Turn the research into a tire shortlist",

    buyerText:
      "Use the technical guides to narrow the specification, then review the catalogue, wholesale supply information or request a quote.",

    products:
      "Browse Products",

    wholesale:
      "Wholesale Supply",

    quote:
      "Request a Quote",
  },

  ar: {
    eyebrow:
      "مركز معرفة إطارات الشاحنات",
    title:
      "أدلة فنية وشراء إطارات الشاحنات بالجملة",
    description:
      "محتوى عملي لمقارنة المقاسات ومواضع المحاور والمواصفات الفنية والاستخدامات وتخطيط الطلبات بالجملة.",
    read:
      "قراءة الدليل",

    buyerTitle:
      "حوّل البحث إلى قائمة إطارات مناسبة",

    buyerText:
      "استخدم الأدلة الفنية لتحديد المواصفات ثم راجع الكتالوج ومعلومات التوريد بالجملة أو اطلب عرض سعر.",

    products:
      "عرض المنتجات",

    wholesale:
      "التوريد بالجملة",

    quote:
      "طلب السعر",
  },
} as const;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {locale} = await params;

  const currentLocale =
    getLocale(locale);

  const t =
    copy[currentLocale];

  const title =
    `${t.title} | ${SITE_CONFIG.brandName}`;

  return {
    title: {
      absolute: title,
    },

    description:
      t.description,

    alternates: {
      canonical:
        `/${currentLocale}/guides`,

      languages: {
        fa: "/fa/guides",
        en: "/en/guides",
        ar: "/ar/guides",
        "x-default":
          "/en/guides",
      },
    },

    openGraph: {
      type: "website",
      siteName:
        SITE_CONFIG.brandName,
      title,
      description:
        t.description,
      url:
        `/${currentLocale}/guides`,
    },

    twitter: {
      card:
        "summary_large_image",
      title,
      description:
        t.description,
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

export default async function GuidesPage({
  params,
}: Props) {
  const {locale} = await params;

  const currentLocale =
    getLocale(locale);

  const t =
    copy[currentLocale];

  const guidesListSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "ItemList",
    name:
      t.title,
    itemListElement:
      tireGuides.map(
        (guide, index) => ({
          "@type":
            "ListItem",
          position:
            index + 1,
          name:
            guide.title[
              currentLocale
            ],
          url:
            `${SITE_CONFIG.siteUrl}/${currentLocale}/guides/${guide.slug}`,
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
              guidesListSchema
            ),
        }}
      />

      <Header />

      <section className="bg-[#0E1B2A] pb-12 pt-28 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <p className="text-[11px] font-black tracking-[0.12em] text-[#F28C28]">
            {t.eyebrow}
          </p>

          <h1 className="mt-2 max-w-4xl text-4xl font-black leading-tight md:text-5xl">
            {t.title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 md:text-[15px]">
            {t.description}
          </p>

        </div>

      </section>

      <section className="py-10 md:py-12">

        <div className="mx-auto grid max-w-7xl gap-4 px-6 md:grid-cols-2 xl:grid-cols-3">

          {tireGuides.map(
            (guide) => (
              <article
                key={guide.slug}
                className="flex flex-col rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_36px_rgba(14,27,42,0.05)]"
              >

                <p className="text-[10px] font-black tracking-[0.1em] text-[#14757A]">
                  {
                    guide.eyebrow[
                      currentLocale
                    ]
                  }
                </p>

                <h2 className="mt-2 text-xl font-black leading-8">
                  {
                    guide.title[
                      currentLocale
                    ]
                  }
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#52606D]">
                  {
                    guide.description[
                      currentLocale
                    ]
                  }
                </p>

                <Link
                  href={`/${currentLocale}/guides/${guide.slug}`}
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0E1B2A] px-4 text-xs font-black text-white transition hover:bg-[#173047]"
                  style={{
                    color: "#ffffff",
                    WebkitTextFillColor:
                      "#ffffff",
                  }}
                >
                  {t.read}
                </Link>

              </article>
            )
          )}

        </div>

      </section>

      <section className="border-t border-black/5 bg-white py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-[20px] bg-[#0E1B2A] px-5 py-6 text-white md:flex md:items-center md:justify-between md:gap-8 md:px-7">

            <div className="max-w-2xl">
              <h2 className="text-xl font-black md:text-2xl">
                {t.buyerTitle}
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/58">
                {t.buyerText}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 md:mt-0 md:justify-end">
              <Link
                href={`/${currentLocale}/products`}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.products}
              </Link>

              <Link
                href={`/${currentLocale}/wholesale`}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {t.wholesale}
              </Link>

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

      <Footer
        locale={currentLocale}
      />

    </main>
  );
}
