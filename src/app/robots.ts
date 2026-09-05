import type {
  MetadataRoute,
} from "next";

import {SITE_CONFIG} from "@/config/site";


export default function robots():
  MetadataRoute.Robots {
  const siteUrl =
    SITE_CONFIG.siteUrl;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
        ],
      },
    ],

    sitemap:
      `${siteUrl}/sitemap.xml`,

    host:
      siteUrl,
  };
}
