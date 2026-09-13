import type {Metadata} from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import {SITE_CONFIG} from "@/config/site";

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
          url: "/images/hero/rahvar-merged-hero.png",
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
      images: ["/images/hero/rahvar-merged-hero.png"],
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
            {SITE_CONFIG.brandName}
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

      <section className="border-b border-black/5 bg-white py-6 md:py-7">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-3 md:grid-cols-2">

            <div className="rounded-2xl border border-black/7 bg-[#F7F4EE] p-4">
              <p className="text-[10px] font-black tracking-[0.12em] text-[#14757A]">
                {currentLocale === "fa"
                  ? "ارتباط تجاری"
                  : currentLocale === "ar"
                    ? "تواصل تجاري"
                    : "BUSINESS CONTACT"}
              </p>

              <h2 className="mt-1.5 text-lg font-black text-[#0E1B2A]">
                Saman
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`tel:${SITE_CONFIG.contacts.saman.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="rounded-lg border border-black/8 bg-white px-3 py-2 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  {SITE_CONFIG.contacts.saman.phone}
                </a>

                <a
                  href={`https://wa.me/${SITE_CONFIG.contacts.saman.whatsapp.replace(/[^0-9]/g, "")}`}
                  dir="ltr"
                  className="rounded-lg border border-black/8 bg-white px-3 py-2 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  WhatsApp {SITE_CONFIG.contacts.saman.whatsapp}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-black/7 bg-[#F7F4EE] p-4">
              <p className="text-[10px] font-black tracking-[0.12em] text-[#14757A]">
                {currentLocale === "fa"
                  ? "ارتباط تجاری"
                  : currentLocale === "ar"
                    ? "تواصل تجاري"
                    : "BUSINESS CONTACT"}
              </p>

              <h2 className="mt-1.5 text-lg font-black text-[#0E1B2A]">
                Salar
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`tel:${SITE_CONFIG.contacts.salar.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="rounded-lg border border-black/8 bg-white px-3 py-2 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  {SITE_CONFIG.contacts.salar.phone}
                </a>

                <a
                  href={`https://wa.me/${SITE_CONFIG.contacts.salar.whatsapp.replace(/[^0-9]/g, "")}`}
                  dir="ltr"
                  className="rounded-lg border border-black/8 bg-white px-3 py-2 text-xs font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:text-[#F28C28]"
                >
                  WhatsApp {SITE_CONFIG.contacts.salar.whatsapp}
                </a>
              </div>
            </div>

          </div>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            dir="ltr"
            className="mt-3 inline-flex text-xs font-bold text-[#52606D] transition hover:text-[#F28C28]"
          >
            {SITE_CONFIG.email}
          </a>

        </div>
      </section>

      <InquiryForm locale={currentLocale} />

      <Footer locale={currentLocale} />
    </main>
  );
}
