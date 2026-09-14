import type {
  MetadataRoute,
} from "next";

import {
  tirePatterns,
} from "@/data/tires";
import {
  tireGuides,
} from "@/data/guides";
import {
  SITE_CONFIG,
} from "@/config/site";
import {
  commercialLandingPages,
} from "@/data/commercialLandingPages";

const locales = [
  "fa",
  "en",
  "ar",
] as const;

type Locale =
  (typeof locales)[number];

function localizedAlternates(
  path: string
) {
  return {
    languages: {
      fa:
        `${SITE_CONFIG.siteUrl}/fa${path}`,
      en:
        `${SITE_CONFIG.siteUrl}/en${path}`,
      ar:
        `${SITE_CONFIG.siteUrl}/ar${path}`,
      "x-default":
        `${SITE_CONFIG.siteUrl}/en${path}`,
    },
  };
}

function pageUrl(
  locale: Locale,
  path: string
) {
  return `${SITE_CONFIG.siteUrl}/${locale}${path}`;
}

export default function sitemap():
  MetadataRoute.Sitemap {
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
      path: "/guides",
      priority: 0.92,
      changeFrequency:
        "weekly" as const,
    },
    {
      path: "/wholesale",
      priority: 0.9,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/brands",
      priority: 0.86,
      changeFrequency:
        "weekly" as const,
    },
    {
      path:
        "/container-calculator",
      priority: 0.82,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/about",
      priority: 0.7,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/contact",
      priority: 0.7,
      changeFrequency:
        "monthly" as const,
    },
    {
      path: "/privacy",
      priority: 0.45,
      changeFrequency:
        "yearly" as const,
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
          pageUrl(
            locale,
            page.path
          ),
        changeFrequency:
          page.changeFrequency,
        priority:
          page.priority,
        alternates:
          localizedAlternates(
            page.path
          ),
      });
    }

    for (
      const commercialPage of
        commercialLandingPages
    ) {
      const path =
        `/solutions/${commercialPage.slug}`;

      pages.push({
        url:
          pageUrl(
            locale,
            path
          ),
        changeFrequency:
          "monthly",
        priority:
          0.93,
        alternates:
          localizedAlternates(
            path
          ),
      });
    }

    for (
      const guide of tireGuides
    ) {
      const path =
        `/guides/${guide.slug}`;

      pages.push({
        url:
          pageUrl(
            locale,
            path
          ),
        changeFrequency:
          "monthly",
        priority:
          0.88,
        alternates:
          localizedAlternates(
            path
          ),
      });
    }

    for (
      const brand of brands
    ) {
      const path =
        `/brands/${brand}`;

      pages.push({
        url:
          pageUrl(
            locale,
            path
          ),
        changeFrequency:
          "weekly",
        priority:
          0.84,
        alternates:
          localizedAlternates(
            path
          ),
      });
    }

    for (
      const pattern of tirePatterns
    ) {
      const path =
        `/products/${pattern.slug}`;

      pages.push({
        url:
          pageUrl(
            locale,
            path
          ),
        changeFrequency:
          "weekly",
        priority:
          0.9,
        alternates:
          localizedAlternates(
            path
          ),
      });
    }
  }

  return pages;
}
