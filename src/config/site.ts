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
