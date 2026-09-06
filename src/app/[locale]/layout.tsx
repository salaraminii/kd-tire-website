import type {Metadata} from "next";
import {SITE_CONFIG} from "@/config/site";
import {NextIntlClientProvider} from "next-intl";
import {getMessages} from "next-intl/server";
import {notFound} from "next/navigation";

import FloatingContact from "@/components/FloatingContact";

const locales = ["fa", "en", "ar"] as const;

type Locale = (typeof locales)[number];

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/+$/, "");
}

function getLocaleMetadata(locale: Locale) {
  if (locale === "en") {
    return {
      title: `${SITE_CONFIG.brandName} | Wholesale Truck Tire Supplier`,
      description:
        `${SITE_CONFIG.brandName} supplies wholesale truck tires for distributors, transport companies and commercial fleets with a focus on reliable sourcing, competitive pricing and international logistics.`,
      locale: "en_US",
    };
  }

  if (locale === "ar") {
    return {
      title: `${SITE_CONFIG.brandName} | توريد إطارات الشاحنات بالجملة`,
      description:
        `${SITE_CONFIG.brandName} توفر إطارات الشاحنات بالجملة للموزعين وشركات النقل والأساطيل التجارية مع التركيز على التوريد الموثوق والأسعار التنافسية والخدمات اللوجستية الدولية.`,
      locale: "ar",
    };
  }

  return {
    title: `${SITE_CONFIG.brandNameFa} | ${SITE_CONFIG.brandName} | فروش عمده لاستیک کامیون`,
    description:
      `${SITE_CONFIG.brandName} تأمین‌کننده و فروشنده عمده لاستیک کامیون برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌های تجاری با تمرکز بر تأمین مطمئن، قیمت رقابتی و حمل بین‌المللی.`,
    locale: "fa_IR",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;

  if (!locales.includes(locale as Locale)) {
    return {};
  }

  const currentLocale = locale as Locale;
  const siteUrl = getSiteUrl();
  const seo = getLocaleMetadata(currentLocale);

  return {
    metadataBase: new URL(siteUrl),

    title: {
      default: seo.title,
      template: `${"%s"} | ${SITE_CONFIG.brandName}`,
    },

    description: seo.description,

    applicationName: SITE_CONFIG.brandName,
    creator: SITE_CONFIG.brandName,
    publisher: SITE_CONFIG.brandName,
    category: "business",

    keywords: [
      SITE_CONFIG.brandName,
      "truck tires",
      "truck tyres",
      "wholesale truck tires",
      "commercial truck tires",
      "heavy truck tires",
      "315/80R22.5",
      "385/65R22.5",
      "295/80R22.5",
      "12R22.5",
      "13R22.5",
      "truck tire supplier",
      "truck tire distributor",
    ],

    /*
      Canonical and hreflang are intentionally NOT defined here.

      This layout wraps every page under /[locale]. If canonical were set to
      /fa, /en or /ar here, internal pages that do not override it could point
      to the language homepage by mistake.

      Each indexable page should define its own canonical + hreflang.
    */

    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.brandName,
      title: seo.title,
      description: seo.description,
      locale: seo.locale,
      alternateLocale:
        currentLocale === "fa"
          ? ["en_US", "ar"]
          : currentLocale === "ar"
            ? ["fa_IR", "en_US"]
            : ["fa_IR", "ar"],
      images: [
        {
          url: `${siteUrl}/images/hero/rahvar-merged-hero.png`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} wholesale truck tire supply`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [`${siteUrl}/images/hero/rahvar-merged-hero.png`],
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

    verification:
      process.env.GOOGLE_SITE_VERIFICATION
        ? {
            google:
              process.env.GOOGLE_SITE_VERIFICATION,
          }
        : undefined,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const messages = await getMessages();
  const direction = currentLocale === "en" ? "ltr" : "rtl";

  const documentLanguageScript = `
    document.documentElement.lang = ${JSON.stringify(currentLocale)};
    document.documentElement.dir = ${JSON.stringify(direction)};
  `;

  const siteUrl =
    getSiteUrl();

  const organizationSchema = {
    "@context":
      "https://schema.org",
    "@type":
      "Organization",
    "@id":
      `${siteUrl}/#organization`,
    name:
      SITE_CONFIG.brandName,
    alternateName: [
      SITE_CONFIG.brandNameFa,
      "RAHVAR TIRE",
    ],
    url:
      siteUrl,
    logo:
      `${siteUrl}/images/brand/rahvar-tire-logo.png`,
    image:
      `${siteUrl}/images/hero/rahvar-merged-hero.png`,
    email:
      SITE_CONFIG.email,
    contactPoint: [
      {
        "@type":
          "ContactPoint",
        contactType:
          "sales",
        telephone:
          SITE_CONFIG.contacts.saman.phone,
        email:
          SITE_CONFIG.email,
        availableLanguage: [
          "fa",
          "en",
          "ar",
        ],
      },
      {
        "@type":
          "ContactPoint",
        contactType:
          "sales",
        telephone:
          SITE_CONFIG.contacts.salar.phone,
        email:
          SITE_CONFIG.email,
        availableLanguage: [
          "fa",
          "en",
        ],
      },
    ],
  };

  return (
    <NextIntlClientProvider messages={messages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              organizationSchema
            ),
        }}
      />

      <script
        dangerouslySetInnerHTML={{
          __html: documentLanguageScript,
        }}
      />

      <div
        dir={direction}
        lang={currentLocale}
        className="locale-root min-h-screen"
      >
        {children}

        <FloatingContact locale={currentLocale} />
      </div>
    </NextIntlClientProvider>
  );
}
