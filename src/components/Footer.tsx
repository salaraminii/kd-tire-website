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
    },
  };

  const l =
    localText[
      currentLocale
    ];

  return (
    <footer className="bg-[#0B1622] text-white">

      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-6 sm:py-12">

        <div className="grid gap-9 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">

          <div>

            <Link
              href={`/${currentLocale}`}
              className="inline-flex items-center gap-2.5"
              aria-label={SITE_CONFIG.brandName}
            >

              <Image
                src="/images/brand/rahvar-tire-mark.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl object-cover"
              />

              <div>

                <div className="text-xl font-black tracking-tight">

                  <span
                    style={{
                      color: "#ffffff",
                      WebkitTextFillColor:
                        "#ffffff",
                    }}
                  >
                    RAHVAR
                  </span>

                  <span
                    className="ms-1"
                    style={{
                      color: "#F28C28",
                      WebkitTextFillColor:
                        "#F28C28",
                    }}
                  >
                    TIRE
                  </span>

                </div>

                {currentLocale === "fa" && (
                  <p className="mt-1 text-[11px] font-bold text-white/45">
                    {SITE_CONFIG.brandNameFa}
                  </p>
                )}

              </div>

            </Link>

            <p className="mt-3.5 max-w-xs text-sm leading-6 text-white/50">
              {t("footerText")}
            </p>

            <Link
              href={`/${currentLocale}/quote`}
              className="mt-4 inline-flex rounded-xl bg-[#F28C28] px-4 py-2.5 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
            >
              {l.quote}
            </Link>

          </div>

          <div>

            <h3 className="font-black">
              {t("products")}
            </h3>

            <div className="mt-3.5 flex flex-col gap-2.5 text-sm text-white/55">

              <Link
                href={`/${currentLocale}/products`}
                className="transition hover:text-[#F28C28]"
              >
                {l.catalogue}
              </Link>

              <Link
                href={`/${currentLocale}/products?axle=MULTI_POSITION&application=LONG_HAUL_HIGH_SPEED`}
                className="transition hover:text-[#F28C28]"
              >
                {t("steer")}
              </Link>

              <Link
                href={`/${currentLocale}/products?axle=DRIVE`}
                className="transition hover:text-[#F28C28]"
              >
                {t("drive")}
              </Link>

              <Link
                href={`/${currentLocale}/products?axle=TRAILER`}
                className="transition hover:text-[#F28C28]"
              >
                {t("trailer")}
              </Link>

            </div>

          </div>

          <div>

            <h3 className="font-black">
              {t("company")}
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-white/55">

              <Link
                href={`/${currentLocale}/brands`}
                className="transition hover:text-[#F28C28]"
              >
                {l.brands}
              </Link>

              <Link
                href={`/${currentLocale}/guides`}
                className="transition hover:text-[#F28C28]"
              >
                {l.guides}
              </Link>

              <Link
                href={`/${currentLocale}/container-calculator`}
                className="transition hover:text-[#F28C28]"
              >
                {l.calculator}
              </Link>

              <Link
                href={`/${currentLocale}/wholesale`}
                className="transition hover:text-[#F28C28]"
              >
                {t("wholesale")}
              </Link>

              <Link
                href={`/${currentLocale}/about`}
                className="transition hover:text-[#F28C28]"
              >
                {t("about")}
              </Link>

              <Link
                href={`/${currentLocale}/contact`}
                className="transition hover:text-[#F28C28]"
              >
                {t("contact")}
              </Link>

            </div>

          </div>

          <div>

            <h3 className="font-black">
              {t("language")}
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-white/55">

              <Link
                href="/fa"
                className="transition hover:text-[#F28C28]"
              >
                فارسی
              </Link>

              <Link
                href="/en"
                className="transition hover:text-[#F28C28]"
              >
                English
              </Link>

              <Link
                href="/ar"
                className="transition hover:text-[#F28C28]"
              >
                العربية
              </Link>

            </div>

          </div>

        </div>

        <div className="mt-8 border-t border-white/10 pt-5 sm:mt-10 sm:pt-5">

          <div className="flex flex-col gap-4 text-sm text-white/35 sm:flex-row sm:items-center sm:justify-between">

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
