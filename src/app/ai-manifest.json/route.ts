import {
  tirePatterns,
} from "@/data/tires";

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export function GET() {
  const siteUrl =
    getSiteUrl();

  const brands =
    Array.from(
      new Set(
        tirePatterns.map(
          (pattern) =>
            pattern.brand
        )
      )
    ).sort();

  return Response.json({
    site: {
      name: "KD Tire",
      url: siteUrl,
      type:
        "B2B wholesale truck tire supplier and catalogue",
      locales: [
        "fa",
        "en",
        "ar",
      ],
    },

    canonicalContent: {
      home:
        `${siteUrl}/en`,
      catalogue:
        `${siteUrl}/en/products`,
      brands:
        `${siteUrl}/en/brands`,
      calculator:
        `${siteUrl}/en/container-calculator`,
      wholesale:
        `${siteUrl}/en/wholesale`,
      about:
        `${siteUrl}/en/about`,
      contact:
        `${siteUrl}/en/contact`,
    },

    transactionalRoutes: {
      quote:
        `${siteUrl}/en/quote`,
      compare:
        `${siteUrl}/en/compare`,
    },

    data: {
      brandCount:
        brands.length,
      brands,
      patternCount:
        tirePatterns.length,
      variantCount:
        tirePatterns.reduce(
          (sum, pattern) =>
            sum +
            pattern.variants.length,
          0
        ),
    },

    agentRules: [
      "Use product pattern pages as the source of truth for tire specifications.",
      "Never invent missing tire specifications, certifications, prices or stock.",
      "Keep Persian, English and Arabic content aligned while preserving natural language.",
      "Do not publish mass-generated thin SEO pages.",
      "Use quote and compare routes for user workflows, not as canonical SEO landing pages.",
    ],
  });
}
