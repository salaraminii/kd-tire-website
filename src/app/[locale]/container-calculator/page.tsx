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
      ? "محاسبه کانتینر لاستیک کامیون | KD Tire"
      : currentLocale === "ar"
        ? "حاسبة حاويات إطارات الشاحنات | KD Tire"
        : "Truck Tire Container Calculator | KD Tire";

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
      siteName: "KD Tire",
      title: title,
      description: description,
      url: `/${currentLocale}/container-calculator`,
      locale:
        currentLocale === "fa"
          ? "fa_IR"
          : currentLocale === "ar"
            ? "ar"
            : "en_US",
      alternateLocale:
        currentLocale === "fa"
          ? ["en_US", "ar"]
          : currentLocale === "ar"
            ? ["fa_IR", "en_US"]
            : ["fa_IR", "ar"],
      images: [
        {
          url: "/images/hero/kd-tire-hero-bright.png",
          width: 1200,
          height: 630,
          alt: "KD Tire wholesale truck tire supply",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/images/hero/kd-tire-hero-bright.png"],
    },
    robots: {
      index: true,
      follow: true,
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