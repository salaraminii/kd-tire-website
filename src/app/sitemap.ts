import type {
  MetadataRoute,
} from "next";

import {
  tirePatterns,
} from "@/data/tires";
import {
  tireGuides,
} from "@/data/guides";
import {SITE_CONFIG} from "@/config/site";


export default function sitemap():
  MetadataRoute.Sitemap {
  const siteUrl =
    SITE_CONFIG.siteUrl;

  const locales = [
    "fa",
    "en",
    "ar",
  ] as const;

  const staticPages = [
    {
      path: "",
      priority: 1,
      changeFrequency:
        "weekly" as const,
    },
    {
      path: "/products",
      priority: 0.95,
      changeFrequency:
        "weekly" as const,
    },
    {
      path: "/brands",
      priority: 0.9,
      changeFrequency:
        "weekly" as const,
    },
    {
      path: "/guides",
      priority: 0.9,
      changeFrequency:
        "weekly" as const,
    },
    {
      path:
        "/container-calculator",
      priority: 0.85,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/wholesale",
      priority: 0.9,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/about",
      priority: 0.75,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/contact",
      priority: 0.75,
      changeFrequency:
        "monthly" as const,
    },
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
          `${siteUrl}/${locale}${page.path}`,

        changeFrequency:
          page.changeFrequency,

        priority:
          page.priority,
      });
    }

    for (
      const guide of tireGuides
    ) {
      pages.push({
        url:
          `${siteUrl}/${locale}/guides/${guide.slug}`,

        changeFrequency:
          "monthly",

        priority:
          0.85,
      });
    }

    for (
      const brand of brands
    ) {
      pages.push({
        url:
          `${siteUrl}/${locale}/brands/${brand}`,

        changeFrequency:
          "weekly",

        priority:
          0.88,
      });
    }

    for (
      const pattern of tirePatterns
    ) {
      pages.push({
        url:
          `${siteUrl}/${locale}/products/${pattern.slug}`,

        changeFrequency:
          "weekly",

        priority:
          0.9,
      });
    }
  }

  return pages;
}
