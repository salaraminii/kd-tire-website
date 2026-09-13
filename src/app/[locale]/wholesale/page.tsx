import type {Metadata} from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";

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
      "تأمین لاستیک کامیون برای فروشندگان، واردکنندگان و ناوگان‌های تجاری",
    intro:
      "RAHVAR TIRE برای سفارش‌های عمده و B2B طراحی شده است؛ از بررسی سایز و Pattern تا درخواست قیمت، برنامه کانتینر و هماهنگی حمل.",
    audienceTitle: "این صفحه برای چه خریدارانی است؟",
    audiences: [
      "فروشندگان و توزیع‌کنندگان لاستیک",
      "شرکت‌های حمل‌ونقل و ناوگان‌های سنگین",
      "واردکنندگان و خریداران منطقه‌ای",
      "پروژه‌های معدنی، ساختمانی و حمل بار سنگین",
    ],
    requestTitle: "برای دریافت پیشنهاد دقیق‌تر چه اطلاعاتی ارسال کنید؟",
    requestItems: [
      "سایز و Pattern یا مدل مورد نظر",
      "محور و نوع کاربری: Steer / Drive / Trailer / Mixed Service",
      "تعداد تقریبی یا حجم سفارش",
      "کشور و بندر یا مقصد نهایی",
      "نوع کانتینر مورد نظر در صورت مشخص بودن",
      "مدارک یا استانداردهایی که باید بررسی شوند",
    ],
    processTitle: "فرآیند سفارش عمده",
    steps: [
      "ارسال سایز، برند، کاربرد و تعداد مورد نیاز",
      "بررسی موجودی و شرایط تأمین",
      "ارائه پیشنهاد قیمت تجاری",
      "تأیید مشخصات و شرایط سفارش",
      "کنترل و هماهنگی کالا",
      "برنامه‌ریزی حمل و تحویل",
    ],
    servicesTitle: "خدمات سفارش‌های تجاری",
    services: [
      "بررسی سفارش‌های کانتینری",
      "امکان بررسی ترکیب سایزهای مختلف",
      "بررسی تاریخ تولید و اطلاعات فنی ثبت‌شده",
      "هماهنگی اسناد تجاری",
      "پشتیبانی برنامه‌ریزی حمل بین‌المللی",
      "تأمین برای فروشندگان و توزیع‌کنندگان",
    ],
    ctaTitle: "برای سفارش عمده آماده‌اید؟",
    cta: "ارسال درخواست قیمت",
  },

  en: {
    eyebrow: "Wholesale & Commercial Supply",
    title:
      "Truck Tire Supply for Distributors, Importers and Commercial Fleets",
    intro:
      "RAHVAR TIRE is built for B2B and wholesale orders, from size and pattern selection to quotation requests, container planning and shipping coordination.",
    audienceTitle: "Who is this service for?",
    audiences: [
      "Truck tire dealers and distributors",
      "Transport companies and heavy commercial fleets",
      "Importers and regional wholesale buyers",
      "Mining, construction and heavy-duty projects",
    ],
    requestTitle: "What to send for a more accurate quotation",
    requestItems: [
      "Required size and preferred pattern or model",
      "Axle and application: Steer / Drive / Trailer / Mixed Service",
      "Estimated quantity or order volume",
      "Destination country and port or final delivery point",
      "Preferred container type when known",
      "Documents or standards that need to be reviewed",
    ],
    processTitle: "Wholesale Order Process",
    steps: [
      "Send required size, brand, application and quantity",
      "Review availability and sourcing conditions",
      "Receive commercial quotation",
      "Confirm product specifications and order conditions",
      "Product inspection and coordination",
      "Shipping and delivery planning",
    ],
    servicesTitle: "Commercial Order Services",
    services: [
      "Container order review",
      "Mixed-size order evaluation",
      "Production date and recorded specification review",
      "Commercial document coordination",
      "International logistics planning support",
      "Distributor and dealer supply",
    ],
    ctaTitle: "Ready to discuss a wholesale order?",
    cta: "Request Wholesale Price",
  },

  ar: {
    eyebrow: "الجملة والتوريد التجاري",
    title:
      "توريد إطارات الشاحنات للموزعين والمستوردين والأساطيل التجارية",
    intro:
      "تم تصميم RAHVAR TIRE لطلبات الجملة وB2B، من اختيار المقاس والنمط إلى طلب السعر وتخطيط الحاوية وتنسيق الشحن.",
    audienceTitle: "لمن هذه الخدمة؟",
    audiences: [
      "تجار وموزعو إطارات الشاحنات",
      "شركات النقل والأساطيل التجارية الثقيلة",
      "المستوردون ومشترو الجملة الإقليميون",
      "مشاريع التعدين والبناء والاستخدام الشاق",
    ],
    requestTitle: "ما المعلومات المطلوبة للحصول على عرض أدق؟",
    requestItems: [
      "المقاس والنمط أو الموديل المطلوب",
      "المحور والاستخدام: Steer / Drive / Trailer / Mixed Service",
      "الكمية التقريبية أو حجم الطلب",
      "بلد الوجهة والميناء أو نقطة التسليم النهائية",
      "نوع الحاوية المفضل عند توفره",
      "المستندات أو المعايير المطلوب مراجعتها",
    ],
    processTitle: "عملية طلب الجملة",
    steps: [
      "إرسال المقاس والعلامة والاستخدام والكمية المطلوبة",
      "مراجعة التوفر وشروط التوريد",
      "استلام عرض السعر التجاري",
      "تأكيد المواصفات وشروط الطلب",
      "فحص وتنسيق البضاعة",
      "تخطيط الشحن والتسليم",
    ],
    servicesTitle: "خدمات الطلبات التجارية",
    services: [
      "مراجعة طلبات الحاويات",
      "إمكانية طلب مقاسات مختلطة",
      "مراجعة تاريخ الإنتاج والمواصفات المسجلة",
      "تنسيق المستندات التجارية",
      "دعم تخطيط الخدمات اللوجستية الدولية",
      "توريد للموزعين والتجار",
    ],
    ctaTitle: "هل أنت مستعد لمناقشة طلب الجملة؟",
    cta: "طلب سعر الجملة",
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
      ? "فروش عمده لاستیک کامیون | تأمین B2B | RAHVAR TIRE"
      : currentLocale === "ar"
        ? "بيع إطارات الشاحنات بالجملة وتوريد B2B | RAHVAR TIRE"
        : "Wholesale Truck Tire Supplier & B2B Supply | RAHVAR TIRE";

  return {
    title: {absolute: title},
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
      siteName: "RAHVAR TIRE",
      title,
      description: t.intro,
      url: `/${currentLocale}/wholesale`,
      images: [
        {
          url: "/images/hero/rahvar-merged-hero.png",
          width: 1200,
          height: 630,
          alt: "RAHVAR TIRE wholesale truck tire supply",
        },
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

export default async function WholesalePage({
  params,
}: Props) {
  const {locale} = await params;
  const currentLocale = getLocale(locale);
  const t = content[currentLocale];

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">
      <Header />

      <section className="bg-[#0E1B2A] pb-12 pt-24 text-white md:pb-14 md:pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-black tracking-[0.08em] text-[#F28C28]">
            {t.eyebrow}
          </p>

          <h1 className="mt-2.5 max-w-5xl text-4xl font-black leading-[1.2] md:text-5xl lg:text-[56px]">
            {t.title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70 md:text-[15px]">
            {t.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
            >
              {t.cta}
            </Link>

            <Link
              href={`/${currentLocale}/products`}
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-black text-white transition hover:border-[#F28C28] hover:text-[#F28C28]"
            >
              {currentLocale === "fa"
                ? "مشاهده کاتالوگ"
                : currentLocale === "ar"
                  ? "عرض الكتالوج"
                  : "View Catalogue"}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-12 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 lg:grid-cols-2">
          <div className="rounded-[22px] border border-black/6 bg-white p-6 shadow-[0_14px_40px_rgba(14,27,42,0.05)]">
            <p className="text-[11px] font-black tracking-[0.08em] text-[#14757A]">B2B BUYERS</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">{t.audienceTitle}</h2>
            <div className="mt-5 grid gap-2.5">
              {t.audiences.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-[#F7F4EE] px-4 py-3 text-sm font-bold leading-6">
                  <span className="text-[#F28C28]">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-black/6 bg-[#12304A] p-6 text-white shadow-[0_14px_40px_rgba(14,27,42,0.08)]">
            <p className="text-[11px] font-black tracking-[0.08em] text-[#F28C28]">RFQ CHECKLIST</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">{t.requestTitle}</h2>
            <div className="mt-5 grid gap-2.5">
              {t.requestItems.map((item, index) => (
                <div key={item} className="flex gap-3 rounded-xl border border-white/8 bg-white/5 px-4 py-3 text-sm font-bold leading-6">
                  <span className="text-[#F28C28]">0{index + 1}</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-black tracking-[0.08em] text-[#14757A]">RAHVAR TIRE</p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">{t.processTitle}</h2>

          <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {t.steps.map((step, index) => (
              <div key={step} className="rounded-[18px] border border-[#0E1B2A]/5 bg-[#F7F4EE] p-5">
                <p className="text-[10px] font-black tracking-[0.08em] text-[#F28C28]">0{index + 1}</p>
                <p className="mt-2.5 text-[15px] font-black leading-7">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#12304A] py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-black text-[#F28C28]">B2B</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">{t.servicesTitle}</h2>

          <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {t.services.map((service) => (
              <div key={service} className="rounded-[18px] border border-white/10 bg-white/5 p-5">
                <span className="text-[#F28C28]">✓</span>
                <p className="mt-2.5 text-[15px] font-bold leading-7">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F28C28] py-10 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-3xl text-3xl font-black text-[#0E1B2A] md:text-4xl">
            {t.ctaTitle}
          </h2>

          <Link
            href="#contact"
            className="shrink-0 rounded-xl bg-[#0E1B2A] px-6 py-3.5 text-center text-sm font-black text-white"
          >
            {t.cta}
          </Link>
        </div>
      </section>

      <InquiryForm locale={currentLocale} />

      <Footer locale={currentLocale} />
    </main>
  );
}
