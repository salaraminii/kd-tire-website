"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useState,
} from "react";

import {
  usePathname,
  useSearchParams,
} from "next/navigation";

import RfqHeaderButton from "@/components/RfqHeaderButton";
import {SITE_CONFIG} from "@/config/site";
import {captureLeadAttribution} from "@/lib/leadAttribution";

const locales = [
  "fa",
  "en",
  "ar",
];

const navText = {
  fa: {
    home: "خانه",
    products: "محصولات",
    brands: "برندها",
    guides: "راهنماها",
    calculator: "محاسبه کانتینر",
    wholesale: "فروش عمده",
    about: "درباره ما",
    contact: "تماس",
    language: "زبان",
  },

  en: {
    home: "Home",
    products: "Products",
    brands: "Brands",
    guides: "Guides",
    calculator: "Container Calculator",
    wholesale: "Wholesale",
    about: "About Us",
    contact: "Contact",
    language: "Language",
  },

  ar: {
    home: "الرئيسية",
    products: "المنتجات",
    brands: "العلامات التجارية",
    guides: "الأدلة",
    calculator: "حاسبة الحاويات",
    wholesale: "البيع بالجملة",
    about: "من نحن",
    contact: "اتصل بنا",
    language: "اللغة",
  },
};

export default function Header() {
  const pathname =
    usePathname();

  const searchParams =
    useSearchParams();

  const [
    menuOpen,
    setMenuOpen,
  ] =
    useState(false);

  useEffect(() => {
    captureLeadAttribution();
  }, []);

  const currentLocale =
    pathname.split("/")[1] ||
    "fa";

  function getLocaleHref(
    locale: string
  ) {
    const parts =
      pathname.split("/");

    if (
      parts[1] === "fa" ||
      parts[1] === "en" ||
      parts[1] === "ar"
    ) {
      parts[1] = locale;
    } else {
      parts.splice(
        1,
        0,
        locale
      );
    }

    const localizedPath =
      parts.join("/") ||
      `/${locale}`;

    const query =
      searchParams.toString();

    return query
      ? `${localizedPath}?${query}`
      : localizedPath;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function rememberLocale(locale: string) {
    document.cookie =
      `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;

    closeMenu();
  }

  const language =
    currentLocale === "en" ||
    currentLocale === "ar"
      ? currentLocale
      : "fa";

  const n =
    navText[language];

  const links = [
    {
      label:
        n.home,

      href:
        `/${language}`,
    },

    {
      label:
        n.products,

      href:
        `/${language}/products`,
    },

    {
      label:
        n.brands,

      href:
        `/${language}/brands`,
    },

    {
      label:
        n.calculator,

      href:
        `/${language}/container-calculator`,
    },

    {
      label:
        n.wholesale,

      href:
        `/${language}/wholesale`,
    },

    {
      label:
        n.about,

      href:
        `/${language}/about`,
    },

    {
      label:
        n.contact,

      href:
        `/${language}/contact`,
    },
  ];

  function isActive(
    href: string
  ) {
    if (
      href ===
      `/${language}`
    ) {
      return (
        pathname ===
        `/${language}`
      );
    }

    return (
      pathname === href ||
      pathname.startsWith(
        `${href}/`
      )
    );
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B1622]/95 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md">

        <div dir="ltr" className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-5 px-4 sm:h-[74px] sm:px-6">

          <Link
            href={`/${language}`}
            className="relative z-50 flex items-center gap-2"
            aria-label={SITE_CONFIG.brandName}
          >

            <Image
              src="/images/brand/rahvar-tire-mark.png"
              alt=""
              width={42}
              height={42}
              className="h-8 w-8 rounded-md object-cover sm:h-9 sm:w-9"
            />

            <div className="leading-none">

              <div className="whitespace-nowrap text-[15px] font-black tracking-[-0.02em] sm:text-[18px]">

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

              {language === "fa" && (
                <div
                  className="mt-1 text-[9px] font-bold tracking-[0.04em] sm:text-[10px]"
                  style={{
                    color:
                      "rgba(255,255,255,0.58)",
                    WebkitTextFillColor:
                      "rgba(255,255,255,0.58)",
                  }}
                >
                  {SITE_CONFIG.brandNameFa}
                </div>
              )}

            </div>

          </Link>

          <nav dir={language === "en" ? "ltr" : "rtl"} className="hidden flex-1 items-center justify-center gap-6 text-[13px] font-semibold xl:flex">

            {links.map(
              (link) => {
                const active =
                  isActive(
                    link.href
                  );

                return (
                  <Link
                    key={
                      `${link.href}-${link.label}`
                    }
                    href={
                      link.href
                    }
                    data-hover-text="true"
                    className={`transition ${
                      active
                        ? "text-[#F28C28]"
                        : "text-white/80 hover:text-[#F28C28]"
                    }`}
                  >
                    <span
                      style={{
                        color:
                          active
                            ? "#F28C28"
                            : "#ffffff",
                        WebkitTextFillColor:
                          active
                            ? "#F28C28"
                            : "#ffffff",
                      }}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              }
            )}

          </nav>

          <div className="hidden items-center gap-3 xl:flex">

            <div className="[&_a]:!text-white [&_button]:!text-white [&_span]:!text-white">
              <RfqHeaderButton
                locale={
                  language
                }
              />
            </div>

            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm">

              {locales.map(
                (locale) => (
                  <Link
                    key={locale}
                    href={getLocaleHref(
                      locale
                    )}
                    onClick={() => rememberLocale(locale)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-black transition ${
                      language ===
                      locale
                        ? "bg-[#F28C28]"
                        : "hover:bg-white/5"
                    }`}
                    style={{
                      color:
                        language ===
                        locale
                          ? "#0E1B2A"
                          : "#ffffff",

                      WebkitTextFillColor:
                        language ===
                        locale
                          ? "#0E1B2A"
                          : "#ffffff",
                    }}
                    aria-current={
                      language === locale
                        ? "page"
                        : undefined
                    }
                  >
                    {locale.toUpperCase()}
                  </Link>
                )
              )}

            </div>

          </div>

          <div className="relative z-50 flex items-center xl:hidden">

            <button
              type="button"
              aria-label={
                menuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={
                menuOpen
              }
              onClick={() =>
                setMenuOpen(
                  !menuOpen
                )
              }
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5"
            >

              <div className="flex w-5 flex-col gap-[5px]">

                <span
                  className={`block h-[2px] w-full bg-white transition ${
                    menuOpen
                      ? "translate-y-[7px] rotate-45"
                      : ""
                  }`}
                />

                <span
                  className={`block h-[2px] w-full bg-white transition ${
                    menuOpen
                      ? "opacity-0"
                      : ""
                  }`}
                />

                <span
                  className={`block h-[2px] w-full bg-white transition ${
                    menuOpen
                      ? "-translate-y-[7px] -rotate-45"
                      : ""
                  }`}
                />

              </div>

            </button>

          </div>

        </div>

      </header>

      <div
        className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#0B1622] transition duration-300 xl:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >

        <div className="flex min-h-full flex-col px-5 pb-[calc(env(safe-area-inset-bottom)+28px)] pt-[78px] sm:px-6 sm:pt-[86px]">

          <nav className="flex flex-col">

            {links.map(
              (link) => {
                const active =
                  isActive(
                    link.href
                  );

                return (
                  <Link
                    key={
                      `${link.href}-${link.label}`
                    }
                    href={
                      link.href
                    }
                    onClick={
                      closeMenu
                    }
                    className={`border-b border-white/10 px-2 py-4 text-xl font-black transition sm:text-2xl ${
                      active
                        ? "bg-white/[0.03]"
                        : ""
                    }`}
                  >
                    <span
                      style={{
                        color:
                          active
                            ? "#F28C28"
                            : "#ffffff",

                        WebkitTextFillColor:
                          active
                            ? "#F28C28"
                            : "#ffffff",

                        opacity: 1,
                        visibility:
                          "visible",
                      }}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              }
            )}

          </nav>

          <div className="mt-6">

            <div className="[&_a]:!text-white [&_button]:!text-white [&_span]:!text-white">
              <RfqHeaderButton
                locale={
                  language
                }
                onClick={
                  closeMenu
                }
              />
            </div>

          </div>

          <div className="mt-7">

            <p
              className="mb-4 text-xs font-black uppercase tracking-[0.2em]"
              style={{
                color:
                  "rgba(255,255,255,0.55)",
                WebkitTextFillColor:
                  "rgba(255,255,255,0.55)",
              }}
            >
              {n.language}
            </p>

            <div className="flex flex-wrap gap-3">

              {locales.map(
                (locale) => (
                  <Link
                    key={locale}
                    href={getLocaleHref(
                      locale
                    )}
                    onClick={() => rememberLocale(locale)}
                    className={`rounded-xl px-5 py-3 text-sm font-black ${
                      language ===
                      locale
                        ? "bg-[#F28C28]"
                        : "border border-white/15 bg-white/[0.02]"
                    }`}
                    style={{
                      color:
                        language ===
                        locale
                          ? "#0E1B2A"
                          : "#ffffff",

                      WebkitTextFillColor:
                        language ===
                        locale
                          ? "#0E1B2A"
                          : "#ffffff",
                    }}
                    aria-current={
                      language === locale
                        ? "page"
                        : undefined
                    }
                  >
                    {locale.toUpperCase()}
                  </Link>
                )
              )}

            </div>

          </div>

        </div>

      </div>
    </>
  );
}
