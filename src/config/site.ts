export type SiteLocale =
  | "fa"
  | "en"
  | "ar";

function resolveSiteUrl() {
  return (
    process.env
      .NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  brandName:
    process.env
      .NEXT_PUBLIC_BRAND_NAME ||
    "RAHVAR TIRE",

  brandNameFa:
    process.env
      .NEXT_PUBLIC_BRAND_NAME_FA ||
    "راهور تایر",

  brandMark:
    process.env
      .NEXT_PUBLIC_BRAND_MARK ||
    "RAHVAR TIRE",

  siteUrl:
    resolveSiteUrl(),

  businessType:
    "B2B Truck Tire Supply",

  email:
    "salaramini1993@gmail.com",

  contacts: {
    saman: {
      name: "Saman",
      phone:
        "+98 939 562 7566",
      whatsapp:
        "+98 914 382 4092",
    },
    salar: {
      name: "Salar",
      phone:
        "+98 914 824 0491",
      whatsapp:
        "+46 70 747 8562",
    },
  },

  defaultLocale:
    "fa" as SiteLocale,

  locales: [
    "fa",
    "en",
    "ar",
  ] as const,
} as const;

export function getBrandName() {
  return SITE_CONFIG.brandName;
}

export function getBrandMark() {
  return SITE_CONFIG.brandMark;
}

export function getSiteUrl() {
  return SITE_CONFIG.siteUrl;
}
