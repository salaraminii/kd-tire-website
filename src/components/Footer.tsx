import Image from "next/image";
import Link from "next/link";
import {SITE_CONFIG} from "@/config/site";
import {
  getLocale,
  getTranslations,
} from "next-intl/server";

type FooterProps = {
  locale?: string;
};

export default async function Footer({
  locale,
}: FooterProps) {
  const requestLocale =
    await getLocale();

  const resolvedLocale =
    locale ||
    requestLocale;

  const currentLocale =
    resolvedLocale === "en" ||
    resolvedLocale === "ar"
      ? resolvedLocale
      : "fa";

  const t =
    await getTranslations({
      locale: currentLocale,
    });

  const localText = {
    fa: {
      catalogue:
        "کاتالوگ محصولات",
      brands:
        "برندها",
      guides:
        "راهنماها",
      calculator:
        "محاسبه کانتینر",
      quote:
        "درخواست قیمت",
      rights:
        "تمامی حقوق محفوظ است.",
      contactInfo:
        "اطلاعات تماس",
      quick:
        "دسترسی سریع",
      saman:
        "سامان",
      salar:
        "سالار",
      privacy:
        "حریم خصوصی",
    },

    en: {
      catalogue:
        "Product Catalogue",
      brands:
        "Brands",
      guides:
        "Guides",
      calculator:
        "Container Calculator",
      quote:
        "Quote Request",
      rights:
        "All rights reserved.",
      contactInfo:
        "Contact Information",
      quick:
        "Quick Links",
      saman:
        "Saman",
      salar:
        "Salar",
      privacy:
        "Privacy",
    },

    ar: {
      catalogue:
        "كتالوج المنتجات",
      brands:
        "العلامات التجارية",
      guides:
        "الأدلة",
      calculator:
        "حاسبة الحاويات",
      quote:
        "طلب السعر",
      rights:
        "جميع الحقوق محفوظة.",
      contactInfo:
        "معلومات الاتصال",
      quick:
        "روابط سريعة",
      saman:
        "سامان",
      salar:
        "سالار",
      privacy:
        "الخصوصية",
    },
  };

  const l =
    localText[
      currentLocale
    ];

  return (
    <footer className="bg-[#091725] text-white">

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6 sm:py-7">

        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.8fr_0.8fr_1.1fr]">

          {/* Brand */}
          <div>

            <Link
              href={`/${currentLocale}`}
              className="inline-flex items-center gap-2.5"
              aria-label={SITE_CONFIG.brandName}
            >
              <Image
                src="/images/brand/rahvar-tire-mark.png"
                alt=""
                width={40}
                height={40}
                className="h-9 w-9 rounded-lg object-cover"
              />

              <div>
                <div className="text-[17px] font-black tracking-tight">
                  <span className="text-white">
                    RAHVAR
                  </span>
                  <span className="ms-1 text-[#F28C28]">
                    TIRE
                  </span>
                </div>

                {currentLocale === "fa" && (
                  <p className="mt-0.5 text-[9px] font-bold text-white/38">
                    {SITE_CONFIG.brandNameFa}
                  </p>
                )}
              </div>
            </Link>

            <p className="mt-3 max-w-[300px] text-[11px] leading-5 text-white/45">
              {t("footerText")}
            </p>

          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[12px] font-black text-white">
              {l.quick}
            </h3>

            <div className="mt-3 flex flex-col gap-2 text-[11px] text-white/52">
              <Link data-hover-text="true" href={`/${currentLocale}`}>
                {t("home")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/products`}>
                {l.catalogue}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/brands`}>
                {l.brands}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/wholesale`}>
                {t("wholesale")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/about`}>
                {t("about")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/contact`}>
                {t("contact")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/privacy`}>
                {l.privacy}
              </Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-[12px] font-black text-white">
              {t("products")}
            </h3>

            <div className="mt-3 flex flex-col gap-2 text-[11px] text-white/52">
              <Link
                data-hover-text="true"
                href={`/${currentLocale}/products?axle=MULTI_POSITION&application=LONG_HAUL_HIGH_SPEED`}
              >
                {t("steer")}
              </Link>
              <Link
                data-hover-text="true"
                href={`/${currentLocale}/products?axle=DRIVE`}
              >
                {t("drive")}
              </Link>
              <Link
                data-hover-text="true"
                href={`/${currentLocale}/products?axle=TRAILER`}
              >
                {t("trailer")}
              </Link>
              <Link
                data-hover-text="true"
                href={`/${currentLocale}/container-calculator`}
              >
                {l.calculator}
              </Link>
              <Link
                data-hover-text="true"
                href={`/${currentLocale}/guides`}
              >
                {l.guides}
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[12px] font-black text-white">
              {l.contactInfo}
            </h3>

            <div className="mt-3 space-y-2.5 text-[11px] text-white/55">

              <div className="grid grid-cols-[54px_minmax(0,1fr)] items-center gap-2">
                <span className="font-black text-white">
                  {l.saman}
                </span>
                <a
                  data-hover-text="true"
                  href={`tel:${SITE_CONFIG.contacts.saman.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="justify-self-start"
                >
                  {SITE_CONFIG.contacts.saman.phone}
                </a>
              </div>

              <div className="grid grid-cols-[54px_minmax(0,1fr)] items-center gap-2">
                <span className="font-black text-white">
                  WhatsApp
                </span>
                <a
                  data-hover-text="true"
                  href={`https://wa.me/${SITE_CONFIG.contacts.saman.whatsapp.replace(/[^0-9]/g, "")}`}
                  dir="ltr"
                  className="justify-self-start"
                >
                  {SITE_CONFIG.contacts.saman.whatsapp}
                </a>
              </div>

              <div className="grid grid-cols-[54px_minmax(0,1fr)] items-center gap-2 pt-1">
                <span className="font-black text-white">
                  {l.salar}
                </span>
                <a
                  data-hover-text="true"
                  href={`tel:${SITE_CONFIG.contacts.salar.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="justify-self-start"
                >
                  {SITE_CONFIG.contacts.salar.phone}
                </a>
              </div>

              <div className="grid grid-cols-[54px_minmax(0,1fr)] items-center gap-2">
                <span className="font-black text-white">
                  WhatsApp
                </span>
                <a
                  data-hover-text="true"
                  href={`https://wa.me/${SITE_CONFIG.contacts.salar.whatsapp.replace(/[^0-9]/g, "")}`}
                  dir="ltr"
                  className="justify-self-start"
                >
                  {SITE_CONFIG.contacts.salar.whatsapp}
                </a>
              </div>

              <a
                data-hover-text="true"
                href={`mailto:${SITE_CONFIG.email}`}
                dir="ltr"
                className="inline-flex pt-1 text-[10px] text-white/45"
              >
                {SITE_CONFIG.email}
              </a>

            </div>
          </div>

        </div>

        <div className="mt-6 border-t border-white/8 pt-4">

          <div className="flex flex-col gap-2 text-[10px] text-white/28 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 {SITE_CONFIG.brandName}.{" "}
              {l.rights}
            </p>

            <p>
              {SITE_CONFIG.businessType}
            </p>
          </div>

        </div>

      </div>

    </footer>
  );
}
