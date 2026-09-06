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
    },
  };

  const l =
    localText[
      currentLocale
    ];

  return (
    <footer className="bg-[#091725] text-white">

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-10">

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          <div>

            <Link
              href={`/${currentLocale}`}
              className="inline-flex items-center gap-2.5"
              aria-label={SITE_CONFIG.brandName}
            >
              <Image
                src="/images/brand/rahvar-tire-mark.png"
                alt=""
                width={42}
                height={42}
                className="h-10 w-10 rounded-lg object-cover"
              />

              <div>
                <div className="text-lg font-black tracking-tight">
                  <span className="text-white">
                    RAHVAR
                  </span>
                  <span className="ms-1 text-[#F28C28]">
                    TIRE
                  </span>
                </div>

                {currentLocale === "fa" && (
                  <p className="mt-1 text-[10px] font-bold text-white/40">
                    {SITE_CONFIG.brandNameFa}
                  </p>
                )}
              </div>
            </Link>

            <p className="mt-4 max-w-xs text-[12px] leading-6 text-white/48">
              {t("footerText")}
            </p>

          </div>

          <div>
            <h3 className="text-sm font-black">
              {l.quick}
            </h3>

            <div className="mt-4 flex flex-col gap-2.5 text-[12px] text-white/55">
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
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black">
              {t("products")}
            </h3>

            <div className="mt-4 flex flex-col gap-2.5 text-[12px] text-white/55">
              <Link data-hover-text="true" href={`/${currentLocale}/products?axle=MULTI_POSITION&application=LONG_HAUL_HIGH_SPEED`}>
                {t("steer")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/products?axle=DRIVE`}>
                {t("drive")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/products?axle=TRAILER`}>
                {t("trailer")}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/container-calculator`}>
                {l.calculator}
              </Link>
              <Link data-hover-text="true" href={`/${currentLocale}/guides`}>
                {l.guides}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black">
              {l.contactInfo}
            </h3>

            <div
              dir="ltr"
              className="mt-4 space-y-2.5 text-left text-[12px] text-white/60"
            >
              <p>
                <strong className="text-white">
                  {l.saman}:
                </strong>{" "}
                +98 939 562 7566
              </p>

              <p>
                <strong className="text-white">
                  WhatsApp:
                </strong>{" "}
                +98 914 382 4092
              </p>

              <p>
                <strong className="text-white">
                  {l.salar}:
                </strong>{" "}
                +98 914 824 0491
              </p>

              <p>
                <strong className="text-white">
                  WhatsApp:
                </strong>{" "}
                +46 70 747 8562
              </p>

              <a
                data-hover-text="true"
                href="mailto:salaramini1993@gmail.com"
                className="inline-block"
              >
                salaramini1993@gmail.com
              </a>
            </div>
          </div>

        </div>

        <div className="mt-8 border-t border-white/10 pt-5">

          <div className="flex flex-col gap-3 text-[11px] text-white/30 sm:flex-row sm:items-center sm:justify-between">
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
