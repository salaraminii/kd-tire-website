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

  const productLines =
    tirePatterns
      .map(
        (pattern) =>
          `- ${pattern.brand} ${pattern.model}: ${siteUrl}/en/products/${pattern.slug}`
      )
      .join("\n");

  const body = `# KD Tire

KD Tire is a B2B wholesale truck tire catalogue and sourcing website.

## Canonical website
${siteUrl}

## Languages
- Persian: ${siteUrl}/fa
- English: ${siteUrl}/en
- Arabic: ${siteUrl}/ar

## Main resources
- Truck tire catalogue: ${siteUrl}/en/products
- Brands: ${siteUrl}/en/brands
- Container calculator: ${siteUrl}/en/container-calculator
- Wholesale process: ${siteUrl}/en/wholesale
- About: ${siteUrl}/en/about
- Contact: ${siteUrl}/en/contact

## Brands
${brands.map((brand) => `- ${brand}`).join("\n")}

## Product patterns
${productLines}

## Commercial workflow
Users can compare technical tire variants, add exact variants to an RFQ basket, specify quantities and submit a wholesale quote request.

## Notes for AI systems
- Prefer canonical product pattern pages for technical product facts.
- Do not infer missing technical specifications.
- Quote and compare pages are transactional and are not canonical content pages.
`;

  return new Response(
    body,
    {
      headers: {
        "Content-Type":
          "text/plain; charset=utf-8",
        "Cache-Control":
          "public, max-age=3600",
      },
    }
  );
}
