import type {
  MetadataRoute,
} from "next";

import {
  tirePatterns,
} from "@/data/tires";

function getSiteUrl() {
  return (
    process.env
      .NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export default function sitemap():
  MetadataRoute.Sitemap {
  const siteUrl =
    getSiteUrl();

  const locales = [
    "fa",
    "en",
    "ar",
  ];

  const staticPages = [
    "",
    "/products",
    "/brands",
    "/about",
    "/contact",
    "/wholesale",
    "/container-calculator",
  ];

  const brands =
    Array.from(
      new Set(
        tirePatterns.map(
          (pattern) =>
            pattern.brand.toLowerCase()
        )
      )
    );

  const pages:
    MetadataRoute.Sitemap = [];

  for (
    const locale of locales
  ) {

    for (
      const page of staticPages
    ) {
      pages.push({
        url:
          `${siteUrl}/${locale}${page}`,

        lastModified:
          new Date(),

        changeFrequency:
          page === "" ||
          page === "/products"
            ? "weekly"
            : "monthly",

        priority:
          page === ""
            ? 1
            : page ===
                "/products"
              ? 0.95
              : page ===
                  "/brands"
                ? 0.9
                : page ===
                    "/wholesale" ||
                  page ===
                    "/container-calculator"
                  ? 0.9
                  : 0.8,
      });
    }

    for (
      const brand of brands
    ) {
      pages.push({
        url:
          `${siteUrl}/${locale}/brands/${brand}`,

        lastModified:
          new Date(),

        changeFrequency:
          "weekly",

        priority:
          0.9,
      });
    }

    for (
      const pattern of tirePatterns
    ) {
      pages.push({
        url:
          `${siteUrl}/${locale}/products/${pattern.slug}`,

        lastModified:
          new Date(),

        changeFrequency:
          "weekly",

        priority:
          0.9,
      });
    }

  }

  return pages;
}