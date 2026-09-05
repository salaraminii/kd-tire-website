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
      title: "تماس با RAHVAR TIRE | استعلام قیمت لاستیک کامیون",
      description:
        "برای دریافت قیمت عمده لاستیک کامیون، شرایط سفارش و همکاری تجاری با RAHVAR TIRE تماس بگیرید.",
    },

    en: {
      title: "Contact RAHVAR TIRE | Wholesale Truck Tire Inquiry",
      description:
        "Contact RAHVAR TIRE for wholesale truck tire pricing, commercial orders and distributor supply inquiries.",
    },

    ar: {
      title: "اتصل بـ RAHVAR TIRE | طلب أسعار إطارات الشاحنات",
      description:
        "تواصل مع RAHVAR TIRE للحصول على أسعار الجملة وطلبات إطارات الشاحنات والتعاون التجاري.",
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
      siteName: "RAHVAR TIRE",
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
          alt: "RAHVAR TIRE wholesale truck tire supply",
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

      <section className="relative overflow-hidden bg-[#0E1B2A] pb-9 pt-24 text-white md:pb-11 md:pt-28">
        <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#14757A]/20 blur-[120px]" />
        <div className="absolute -bottom-52 left-0 h-[360px] w-[360px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <p className="text-[11px] font-black tracking-[0.14em] text-[#F28C28]">
            KD TIRE
          </p>

          <h1 className="mt-2 max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            {currentLocale === "fa"
              ? "تماس و استعلام قیمت"
              : currentLocale === "ar"
                ? "الاتصال وطلب السعر"
                : "Contact & Wholesale Inquiry"}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 md:text-[15px]">
            {currentLocale === "fa"
              ? "اطلاعات مورد نیاز خود را برای دریافت قیمت عمده، مشخصات فنی، MOQ و شرایط سفارش ارسال کنید."
              : currentLocale === "ar"
                ? "أرسل تفاصيل طلبك للحصول على سعر الجملة والمواصفات الفنية والحد الأدنى للطلب وشروط التوريد."
                : "Send your product details to receive wholesale pricing, technical specifications, MOQ and supply terms."}
          </p>

        </div>
      </section>

      <InquiryForm locale={currentLocale} />

      <Footer locale={currentLocale} />
    </main>
  );
}
