import type {Metadata} from "next";
import {SITE_CONFIG} from "@/config/site";
import Image from "next/image";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import BrandOverview from "@/components/BrandOverview";

import {
  tirePatterns,
  type TireLocale,
} from "@/data/tires";

import {getTranslations} from "next-intl/server";

const sizes = [
  "315/80R22.5",
  "385/65R22.5",
  "295/80R22.5",
  "12R22.5",
  "13R22.5",
];


function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}): Promise<Metadata> {
  const {locale} = await params;

  const currentLocale: TireLocale =
    locale === "en" || locale === "ar"
      ? locale
      : "fa";

  const metadata = {
    fa: {
      title:
        `${SITE_CONFIG.brandNameFa} | ${SITE_CONFIG.brandName} | فروش عمده و تأمین لاستیک کامیون`,
      description:
        "کاتالوگ و تأمین عمده لاستیک کامیون برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌های تجاری؛ بررسی برند، سایز، محور، مشخصات فنی و ارسال درخواست قیمت.",
      locale: "fa_IR",
    },
    en: {
      title:
        `${SITE_CONFIG.brandName} | Wholesale Truck Tire Supplier`,
      description:
        "Wholesale truck tire catalogue and B2B sourcing for distributors, transport companies and commercial fleets. Compare brands, sizes and technical variants and request a quote.",
      locale: "en_US",
    },
    ar: {
      title:
        `${SITE_CONFIG.brandName} | توريد إطارات الشاحنات بالجملة`,
      description:
        "كتالوج وتوريد إطارات الشاحنات بالجملة للموزعين وشركات النقل والأساطيل التجارية مع مقارنة المقاسات والمواصفات وطلب عرض سعر.",
      locale: "ar",
    },
  } as const;

  const seo =
    metadata[currentLocale];

  return {
    title: {
      absolute: seo.title,
    },

    description:
      seo.description,

    alternates: {
      canonical:
        `/${currentLocale}`,

      languages: {
        fa: "/fa",
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },

    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.brandName,
      title: seo.title,
      description:
        seo.description,
      url:
        `/${currentLocale}`,
      locale:
        seo.locale,
      alternateLocale:
        currentLocale === "fa"
          ? ["en_US", "ar"]
          : currentLocale === "ar"
            ? ["fa_IR", "en_US"]
            : ["fa_IR", "ar"],
      images: [
        {
          url:
            "/images/hero/kd-tire-hero-bright.png",
          width: 1200,
          height: 630,
          alt:
            `${SITE_CONFIG.brandName} wholesale truck tire supply`,
        },
      ],
    },

    twitter: {
      card:
        "summary_large_image",
      title:
        seo.title,
      description:
        seo.description,
      images: [
        "/images/hero/kd-tire-hero-bright.png",
      ],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}) {
  const {locale} = await params;

  const currentLocale: TireLocale =
    locale === "en" || locale === "ar"
      ? locale
      : "fa";

  const t = await getTranslations({
    locale: currentLocale,
  });

  const categories = [
    {
      title: t("steer"),
      code: "STEER",
      description: t("steerDesc"),
      accent: "01",
      href: `/${currentLocale}/products?axle=MULTI_POSITION&application=LONG_HAUL_HIGH_SPEED`,
      image:
        "/images/tires/copartner/cp963.jpg",
      imageAlt:
        "COPARTNER CP963 truck tire",
    },

    {
      title: t("drive"),
      code: "DRIVE",
      description: t("driveDesc"),
      accent: "02",
      href: `/${currentLocale}/products?axle=DRIVE`,
      image:
        "/images/tires/copartner/cp157a.jpg",
      imageAlt:
        "COPARTNER CP157A drive axle truck tire",
    },

    {
      title: t("trailer"),
      code: "TRAILER",
      description: t("trailerDesc"),
      accent: "03",
      href: `/${currentLocale}/products?axle=TRAILER`,
      image:
        "/images/tires/copartner/cp586.jpg",
      imageAlt:
        "COPARTNER CP586 trailer truck tire",
    },

    {
      title: t("offroad"),
      code: "ON / OFF ROAD",
      description: t("offroadDesc"),
      accent: "04",
      href: `/${currentLocale}/products?application=MINING_BUILDING`,
      image:
        "/images/tires/copartner/cp776.jpg",
      imageAlt:
        "COPARTNER CP776 on and off road truck tire",
    },
  ];

  const advantages = [
    {
      number: "01",
      title: t("adv1"),
      text: t("adv1Text"),
    },
    {
      number: "02",
      title: t("adv2"),
      text: t("adv2Text"),
    },
    {
      number: "03",
      title: t("adv3"),
      text: t("adv3Text"),
    },
    {
      number: "04",
      title: t("adv4"),
      text: t("adv4Text"),
    },
  ];

  // IMPORTANT:
  // Do not call this variable "process"
  // because Node.js uses process.env
  const processSteps = [
    t("process1"),
    t("process2"),
    t("process3"),
    t("process4"),
    t("process5"),
    t("process6"),
  ];

  const featuredPatterns = tirePatterns.slice(0, 6);

  const siteUrl =
    getSiteUrl();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    alternateName: [SITE_CONFIG.brandNameFa, "RAHVAR TIRE"],
    url: siteUrl,
    description: t("heroDescription"),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_CONFIG.brandName,
    alternateName: [SITE_CONFIG.brandNameFa, "RAHVAR TIRE"],
    url: siteUrl,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: [
      "fa-IR",
      "en",
      "ar",
    ],
  };

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <Header />

      {/* HERO */}
      <section className="bg-[#071421] pt-[66px] text-white sm:pt-[74px]">

        <div className="relative min-h-[510px] overflow-hidden sm:min-h-[560px] md:min-h-[640px]">

          <Image
            src="/images/hero/kd-tire-hero-bright.png"
            alt={`${SITE_CONFIG.brandName} wholesale truck tire supply`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[left_center]"
          />

          {/* Darken only the text side, keep the truck bright and visible */}
          <div className="absolute inset-0 bg-[#071421]/28 sm:bg-transparent sm:bg-gradient-to-l sm:from-[#071421]/98 sm:via-[#071421]/78 sm:to-transparent" />

          {/* Very light bottom fade for a clean transition into the trust bar */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071421]/35 to-transparent" />

          <div className="relative z-10 mx-auto flex min-h-[510px] max-w-7xl items-center px-5 py-8 sm:min-h-[560px] sm:px-6 sm:py-10 md:min-h-[640px] md:py-12">

            <div
              className={`w-full max-w-[700px] ${
                currentLocale === "en"
                  ? "ml-auto text-left"
                  : "ml-auto text-right"
              }`}
            >

              <p className="mb-3 text-xs font-black tracking-[0.06em] text-[#F28C28] sm:mb-5 sm:text-sm sm:tracking-[0.08em]">
                {t("heroEyebrow")}
              </p>

              {currentLocale === "fa" && (
                <p className="-mt-1 mb-3 text-[11px] font-bold tracking-[0.03em] text-white/55 sm:mb-4">
                  RAHVAR TIRE · {SITE_CONFIG.brandNameFa}
                </p>
              )}

              <h1 className="text-[38px] font-black leading-[1.16] text-white min-[390px]:text-[42px] sm:text-5xl md:text-6xl xl:text-7xl">
                {t("heroTitle1")}

                <br />

                {t("heroTitle2")}
              </h1>

              <p className="mt-4 max-w-[620px] text-[14px] leading-7 text-white/80 sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
                {t("heroDescription")}
              </p>

              <div className="mt-6 grid max-w-[520px] grid-cols-1 gap-3 min-[390px]:grid-cols-2 sm:mt-8">

                <Link
                  href={`/${currentLocale}/contact`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#F28C28] px-5 text-sm font-black sm:min-h-[54px] sm:px-7 sm:text-base text-[#0E1B2A] shadow-[0_14px_34px_rgba(242,140,40,0.20)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
                >
                  {t("quote")}
                </Link>

                <Link
                  href={`/${currentLocale}/products`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/25 bg-[#071421]/35 px-5 text-sm font-black sm:min-h-[54px] sm:px-7 sm:text-base text-white backdrop-blur-sm transition hover:bg-white/10"
                >
                  {t("viewProducts")}
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* TRUST */}
      <section className="bg-[#12304A] text-white">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-7 text-center md:grid-cols-4">

          {[
            t("trustQuality"),
            t("trustShipping"),
            t("trustDirect"),
            t("trustWholesale"),
          ].map((item, index) => (
            <div key={item}>

              <p className="mb-1 text-xs text-white/40">
                0{index + 1}
              </p>

              <strong>
                {item}
              </strong>

            </div>
          ))}

        </div>

      </section>

      {/* CATEGORIES */}
      <section
        id="categories"
        className="bg-[#F7F4EE] py-28"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-14 max-w-3xl">

            <p className="mb-3 text-sm font-bold text-[#14757A]">
              {t("categoryEyebrow")}
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              {t("categoryTitle")}
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {categories.map((category) => (
              <Link
                key={category.code}
                href={category.href}
                className="group overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_16px_50px_rgba(14,27,42,0.08)] transition duration-300 hover:-translate-y-2"
              >

                <div className="relative h-[250px] overflow-hidden bg-gradient-to-br from-[#162532] via-[#0F1A24] to-[#0A1219]">

                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

                  <div className="absolute inset-5 overflow-hidden rounded-[22px] bg-white shadow-[0_24px_55px_rgba(0,0,0,0.32)]">

                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-105"
                    />

                  </div>

                  <span className="absolute left-6 top-6 z-10 rounded-full bg-[#0E1B2A]/85 px-3 py-2 text-xs font-black text-white shadow-sm backdrop-blur">
                    {category.accent}
                  </span>

                  <span className="absolute bottom-6 right-6 z-10 rounded-full bg-[#F28C28] px-3 py-2 text-[10px] font-black tracking-[0.12em] text-[#0E1B2A] shadow-sm">
                    {category.code}
                  </span>

                </div>

                <div className="p-7">

                  <p className="text-xs font-black tracking-[0.18em] text-[#F28C28]">
                    {category.code}
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    {category.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] leading-7 text-[#6F7782]">
                    {category.description}
                  </p>

                  <div className="mt-6 font-black">
                    {t("viewModels")} →
                  </div>

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* SIZES */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <p className="mb-3 text-sm font-bold text-[#14757A]">
            {t("sizesEyebrow")}
          </p>

          <h2 className="text-4xl font-black">
            {t("sizesTitle")}
          </h2>

          <div className="mt-10 flex flex-wrap gap-4">

            {sizes.map((size) => (
              <Link
                key={size}
                href={`/${currentLocale}/products?size=${encodeURIComponent(
                  size
                )}`}
                dir="ltr"
                className="rounded-2xl border border-[#0E1B2A]/10 bg-[#F7F4EE] px-7 py-4 text-lg font-black transition hover:-translate-y-1 hover:border-[#F28C28]"
              >
                {size}
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* BRAND OVERVIEW */}
      <BrandOverview
        locale={currentLocale}
      />

      {/* FEATURED PRODUCTS */}
      <section
        id="products"
        className="bg-[#F2EFE8] py-28"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

            <div>

              <p className="mb-3 text-sm font-bold text-[#14757A]">
                {t("featuredEyebrow")}
              </p>

              <h2 className="text-4xl font-black md:text-5xl">
                {t("featuredTitle")}
              </h2>

            </div>

            <Link
              href={`/${currentLocale}/products`}
              className="rounded-xl border border-[#0E1B2A]/10 bg-white px-5 py-3 text-sm font-black"
            >
              {t("viewProducts")}
            </Link>

          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {featuredPatterns.map((pattern) => (
              <article
                key={pattern.slug}
                className="group overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_18px_60px_rgba(14,27,42,0.08)] transition duration-300 hover:-translate-y-2"
              >

                <Link
                  href={`/${currentLocale}/products/${pattern.slug}`}
                  className="relative block h-[390px] overflow-hidden bg-gradient-to-b from-[#1A2A38] to-[#0E171F]"
                >

                  <Image
                    src={pattern.image}
                    alt={
                      pattern.alt[
                        currentLocale
                      ]
                    }
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-8 transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute right-5 top-5 rounded-full bg-[#F28C28] px-4 py-2 text-xs font-black text-[#0E1B2A]">
                    {
                      pattern.axle[
                        currentLocale
                      ]
                    }
                  </span>

                </Link>

                <div className="p-8">

                  <p className="text-sm font-black text-[#14757A]">
                    {pattern.brand}
                  </p>

                  <Link
                    href={`/${currentLocale}/products/${pattern.slug}`}
                  >
                    <h3 className="mt-1 text-3xl font-black">
                      {pattern.model}
                    </h3>
                  </Link>

                  <p className="mt-4 leading-7 text-[#6F7782]">
                    {
                      pattern.application[
                        currentLocale
                      ]
                    }
                  </p>

                  <div
                    className="mt-5 flex flex-wrap gap-2"
                    dir="ltr"
                  >

                    {pattern.sizes
                      .slice(0, 4)
                      .map((size) => (
                        <span
                          key={size}
                          className="rounded-lg bg-[#F7F4EE] px-3 py-2 text-xs font-black"
                        >
                          {size}
                        </span>
                      ))}

                  </div>

                  <Link
                    href={`/${currentLocale}/products/${pattern.slug}`}
                    className="mt-6 flex min-h-[56px] items-center justify-center rounded-xl bg-[#0E1B2A] px-4 text-center font-black text-white"
                  >
                    {t("specs")}
                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* WHY */}
      <section
        id="about"
        className="bg-[#0E1B2A] py-28 text-white"
      >

        <div className="mx-auto max-w-7xl px-6">

          <p className="mb-3 text-sm font-bold text-[#F28C28]">
            {t("whyEyebrow")}
          </p>

          <h2 className="mb-14 text-4xl font-black md:text-5xl">
            {t("whyTitle")}
          </h2>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

            {advantages.map((item) => (
              <article
                key={item.number}
                className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7"
              >

                <p className="text-[#F28C28]">
                  {item.number}
                </p>

                <h3 className="mt-5 text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-white/60">
                  {item.text}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* PROCESS */}
      <section
        id="wholesale"
        className="bg-white py-28"
      >

        <div className="mx-auto max-w-7xl px-6">

          <p className="mb-3 text-sm font-bold text-[#14757A]">
            {t("processEyebrow")}
          </p>

          <h2 className="mb-14 text-4xl font-black md:text-5xl">
            {t("processTitle")}
          </h2>

          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">

            {processSteps.map((step, index) => (
              <div
                key={step}
                className="rounded-[22px] bg-[#F7F4EE] p-6"
              >

                <span className="font-black text-[#F28C28]">
                  0{index + 1}
                </span>

                <h3 className="mt-4 font-black">
                  {step}
                </h3>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* VOLUME */}
      <section className="bg-[#12304A] py-28 text-white">

        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">

          <div>

            <p className="font-bold text-[#F28C28]">
              {t("volumeEyebrow")}
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              {t("volumeTitle")}
            </h2>

            <p className="mt-6 leading-8 text-white/65">
              {t("volumeText")}
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {[
              t("containerOrders"),
              t("mixedSizes"),
              t("wholesalePricing"),
              t("distributorSupply"),
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center font-black"
              >
                {item}
              </div>
            ))}

          </div>

        </div>

      </section>

      <InquiryForm
        locale={currentLocale}
      />

      <Footer
        locale={currentLocale}
      />

    </main>
  );
}