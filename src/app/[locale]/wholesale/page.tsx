import type {Metadata} from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Locale = "fa" | "en" | "ar";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

function getLocale(locale: string): Locale {
  if (locale === "en" || locale === "ar") {
    return locale;
  }

  return "fa";
}

const content = {
  fa: {
    eyebrow: "فروش عمده و تأمین تجاری",

    title:
      "تأمین لاستیک کامیون برای فروشندگان و ناوگان‌های تجاری",

    intro:
      "KD Tire برای سفارش‌های عمده، تأمین فروشندگان، توزیع‌کنندگان، شرکت‌های حمل‌ونقل و ناوگان‌های تجاری طراحی شده است.",

    processTitle:
      "فرآیند سفارش عمده",

    steps: [
      "ارسال سایز، برند، کاربرد و تعداد مورد نیاز",
      "بررسی موجودی و شرایط تأمین",
      "ارائه پیشنهاد قیمت تجاری",
      "تأیید مشخصات و شرایط سفارش",
      "کنترل و هماهنگی کالا",
      "برنامه‌ریزی حمل و تحویل",
    ],

    servicesTitle:
      "خدمات سفارش‌های تجاری",

    services: [
      "بررسی سفارش‌های کانتینری",
      "امکان بررسی ترکیب سایزهای مختلف",
      "بررسی تاریخ تولید و اطلاعات فنی",
      "هماهنگی اسناد تجاری",
      "پشتیبانی حمل بین‌المللی",
      "تأمین برای فروشندگان و توزیع‌کنندگان",
    ],

    ctaTitle:
      "برای سفارش عمده آماده‌اید؟",

    cta:
      "ارسال درخواست قیمت",
  },

  en: {
    eyebrow: "Wholesale & Commercial Supply",

    title:
      "Truck Tire Supply for Distributors and Commercial Fleets",

    intro:
      "KD Tire supports wholesale orders for distributors, transport companies, dealers and commercial fleets.",

    processTitle:
      "Wholesale Order Process",

    steps: [
      "Send required size, brand, application and quantity",
      "Review availability and sourcing conditions",
      "Receive commercial quotation",
      "Confirm product specifications and order conditions",
      "Product inspection and coordination",
      "Shipping and delivery planning",
    ],

    servicesTitle:
      "Commercial Order Services",

    services: [
      "Container order review",
      "Mixed-size order evaluation",
      "Production date and specification review",
      "Commercial document coordination",
      "International logistics support",
      "Distributor and dealer supply",
    ],

    ctaTitle:
      "Ready to place a wholesale order?",

    cta:
      "Request Wholesale Price",
  },

  ar: {
    eyebrow: "الجملة والتوريد التجاري",

    title:
      "توريد إطارات الشاحنات للموزعين والأساطيل التجارية",

    intro:
      "تدعم KD Tire طلبات الجملة للموزعين وشركات النقل والتجار والأساطيل التجارية.",

    processTitle:
      "عملية طلب الجملة",

    steps: [
      "إرسال المقاس والعلامة والاستخدام والكمية المطلوبة",
      "مراجعة التوفر وشروط التوريد",
      "استلام عرض السعر التجاري",
      "تأكيد المواصفات وشروط الطلب",
      "فحص وتنسيق البضاعة",
      "تخطيط الشحن والتسليم",
    ],

    servicesTitle:
      "خدمات الطلبات التجارية",

    services: [
      "مراجعة طلبات الحاويات",
      "إمكانية طلب مقاسات مختلطة",
      "مراجعة تاريخ الإنتاج والمواصفات",
      "تنسيق المستندات التجارية",
      "دعم الخدمات اللوجستية الدولية",
      "توريد للموزعين والتجار",
    ],

    ctaTitle:
      "هل أنت مستعد لطلب الجملة؟",

    cta:
      "طلب سعر الجملة",
  },
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {locale} = await params;

  const currentLocale = getLocale(locale);

  const t = content[currentLocale];

  const title =
    currentLocale === "fa"
      ? "فروش عمده لاستیک کامیون | KD Tire"
      : currentLocale === "ar"
        ? "بيع إطارات الشاحنات بالجملة | KD Tire"
        : "Wholesale Truck Tire Supply | KD Tire";

  return {
    title: {
      absolute: title,
    },

    description: t.intro,

    alternates: {
      canonical: `/${currentLocale}/wholesale`,

      languages: {
        fa: "/fa/wholesale",
        en: "/en/wholesale",
        ar: "/ar/wholesale",
        "x-default": "/en/wholesale",
      },
    },

    openGraph: {
      type: "website",
      siteName: "KD Tire",
      title: title,
      description: t.intro,
      url: `/${currentLocale}/wholesale`,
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
      description: t.intro,
      images: ["/images/hero/kd-tire-hero-bright.png"],
    },
  };
}

export default async function WholesalePage({
  params,
}: Props) {
  const {locale} = await params;

  const currentLocale = getLocale(locale);

  const t = content[currentLocale];

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">
      <Header />

      <section className="bg-[#0E1B2A] pb-24 pt-40 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-black text-[#F28C28]">
            {t.eyebrow}
          </p>

          <h1 className="mt-4 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            {t.title}
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">
            {t.intro}
          </p>

        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-black text-[#14757A]">
            KD TIRE
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            {t.processTitle}
          </h2>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.steps.map((step, index) => (
              <div
                key={step}
                className="rounded-[24px] bg-[#F7F4EE] p-7"
              >
                <p className="text-sm font-black text-[#F28C28]">
                  0{index + 1}
                </p>

                <p className="mt-4 text-lg font-black leading-8">
                  {step}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-[#12304A] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-black text-[#F28C28]">
            B2B
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            {t.servicesTitle}
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.services.map((service) => (
              <div
                key={service}
                className="rounded-[24px] border border-white/10 bg-white/5 p-7"
              >
                <span className="text-[#F28C28]">
                  ✓
                </span>

                <p className="mt-4 text-lg font-bold leading-8">
                  {service}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-[#F28C28] py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between">

          <h2 className="max-w-3xl text-4xl font-black text-[#0E1B2A] md:text-5xl">
            {t.ctaTitle}
          </h2>

          <Link
            href={`/${currentLocale}/contact`}
            className="shrink-0 rounded-xl bg-[#0E1B2A] px-8 py-4 text-center font-black text-white"
          >
            {t.cta}
          </Link>

        </div>
      </section>

      <Footer locale={currentLocale} />
    </main>
  );
}