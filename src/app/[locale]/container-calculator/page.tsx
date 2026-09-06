import type {
  Metadata,
} from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContainerCalculator from "@/components/ContainerCalculator";

import type {
  TireLocale,
} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

function getLocale(
  locale: string
): TireLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {locale} =
    await params;

  const currentLocale =
    getLocale(locale);

  const title =
    currentLocale === "fa"
      ? "محاسبه کانتینر لاستیک کامیون | RAHVAR TIRE"
      : currentLocale === "ar"
        ? "حاسبة حاويات إطارات الشاحنات | RAHVAR TIRE"
        : "Truck Tire Container Calculator | RAHVAR TIRE";

  const description =
    currentLocale === "fa"
      ? "محاسبه تعداد کانتینر مورد نیاز براساس تعداد لاستیک و ظرفیت تأییدشده بارگیری."
      : currentLocale === "ar"
        ? "حساب عدد الحاويات المطلوبة بناءً على كمية الإطارات وسعة التحميل المؤكدة."
        : "Calculate required truck tire containers using the required quantity and confirmed loading capacity.";

  return {
    title: {
      absolute: title,
    },
    description,

    alternates: {
      canonical:
        `/${currentLocale}/container-calculator`,

      languages: {
        fa:
          "/fa/container-calculator",

        en:
          "/en/container-calculator",

        ar:
          "/ar/container-calculator",

        "x-default":
          "/en/container-calculator",
      },
    },

    openGraph: {
      type: "website",
      siteName: "RAHVAR TIRE",
      title,
      description,
      url:
        `/${currentLocale}/container-calculator`,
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
          width: 1200,
          height: 630,
          alt:
            "RAHVAR TIRE truck tire container calculator",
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
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function ContainerCalculatorPage({
  params,
}: Props) {
  const {locale} =
    await params;

  const currentLocale =
    getLocale(locale);

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <Header />

      <ContainerCalculator
        locale={
          currentLocale
        }
      />

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}