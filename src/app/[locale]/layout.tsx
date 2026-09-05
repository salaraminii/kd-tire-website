import type {Metadata} from "next";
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
      title: "KD Tire | Wholesale Truck Tire Supplier",
      description:
        "KD Tire supplies wholesale truck tires for distributors, transport companies and commercial fleets with a focus on reliable sourcing, competitive pricing and international logistics.",
      locale: "en_US",
    };
  }

  if (locale === "ar") {
    return {
      title: "KD Tire | توريد إطارات الشاحنات بالجملة",
      description:
        "توفر KD Tire إطارات الشاحنات بالجملة للموزعين وشركات النقل والأساطيل التجارية مع التركيز على التوريد الموثوق والأسعار التنافسية والخدمات اللوجستية الدولية.",
      locale: "ar",
    };
  }

  return {
    title: "KD Tire | فروش عمده لاستیک کامیون",
    description:
      "KD Tire تأمین‌کننده و فروشنده عمده لاستیک کامیون برای فروشندگان، شرکت‌های حمل‌ونقل و ناوگان‌های تجاری با تمرکز بر تأمین مطمئن، قیمت رقابتی و حمل بین‌المللی.",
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
      template: "%s | KD Tire",
    },

    description: seo.description,

    applicationName: "KD Tire",
    creator: "KD Tire",
    publisher: "KD Tire",
    category: "business",

    keywords: [
      "KD Tire",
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
      siteName: "KD Tire",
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
          url: `${siteUrl}/images/hero/truck-hero.jpg`,
          width: 1200,
          height: 630,
          alt: "KD Tire wholesale truck tire supply",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [`${siteUrl}/images/hero/truck-hero.jpg`],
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

  return (
    <NextIntlClientProvider messages={messages}>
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
