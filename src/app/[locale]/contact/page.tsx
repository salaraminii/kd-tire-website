import type {Metadata} from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";

import type {TireLocale} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

function getLocale(locale: string): TireLocale {
  if (locale === "en" || locale === "ar") {
    return locale;
  }

  return "fa";
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {locale} = await params;

  const currentLocale = getLocale(locale);

  const metadata = {
    fa: {
      title: "تماس با KD Tire | استعلام قیمت لاستیک کامیون",
      description:
        "برای دریافت قیمت عمده لاستیک کامیون، شرایط سفارش و همکاری تجاری با KD Tire تماس بگیرید.",
    },

    en: {
      title: "Contact KD Tire | Wholesale Truck Tire Inquiry",
      description:
        "Contact KD Tire for wholesale truck tire pricing, commercial orders and distributor supply inquiries.",
    },

    ar: {
      title: "اتصل بـ KD Tire | طلب أسعار إطارات الشاحنات",
      description:
        "تواصل مع KD Tire للحصول على أسعار الجملة وطلبات إطارات الشاحنات والتعاون التجاري.",
    },
  };

  const seo = metadata[currentLocale];

  return {
    title: {
      absolute: seo.title,
    },

    description: seo.description,

    alternates: {
      canonical: `/${currentLocale}/contact`,

      languages: {
        fa: "/fa/contact",
        en: "/en/contact",
        ar: "/ar/contact",
        "x-default": "/en/contact",
      },
    },

    openGraph: {
      type: "website",
      siteName: "KD Tire",
      title: seo.title,
      description: seo.description,
      url: `/${currentLocale}/contact`,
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
      title: seo.title,
      description: seo.description,
      images: ["/images/hero/kd-tire-hero-bright.png"],
    },
  };
}

export default async function ContactPage({
  params,
}: Props) {
  const {locale} = await params;

  const currentLocale = getLocale(locale);

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">
      <Header />

      <section className="bg-[#0E1B2A] pb-16 pt-36 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-black text-[#F28C28]">
            KD TIRE
          </p>

          <h1 className="mt-4 text-5xl font-black md:text-7xl">
            {currentLocale === "fa"
              ? "تماس و استعلام قیمت"
              : currentLocale === "ar"
                ? "الاتصال وطلب السعر"
                : "Contact & Wholesale Inquiry"}
          </h1>

        </div>
      </section>

      <InquiryForm locale={currentLocale} />

      <Footer locale={currentLocale} />
    </main>
  );
}
