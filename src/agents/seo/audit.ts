import type {
  SeoAuditResult,
  SeoFinding,
  SeoPageAudit,
} from "../types";

function getTagContent(
  html: string,
  pattern: RegExp
) {
  const match =
    html.match(pattern);

  return match?.[1]?.trim() ??
    null;
}

function countMatches(
  html: string,
  pattern: RegExp
) {
  return (
    html.match(pattern) ?? []
  ).length;
}

function normalizeSiteUrl(
  value: string
) {
  return value.replace(
    /\/+$/,
    ""
  );
}

function sameOrigin(
  base: string,
  target: string
) {
  try {
    return (
      new URL(base).origin ===
      new URL(target).origin
    );
  } catch {
    return false;
  }
}

function pageFindings(input: {
  url: string;
  status: number;
  title: string | null;
  description: string | null;
  canonical: string | null;
  robots: string | null;
  hreflangCount: number;
  h1Count: number;
}): SeoFinding[] {
  const findings: SeoFinding[] =
    [];

  if (
    input.status < 200 ||
    input.status >= 400
  ) {
    findings.push({
      url: input.url,
      severity: "error",
      code: "HTTP_STATUS",
      message:
        `Unexpected HTTP status ${input.status}.`,
    });
  }

  if (!input.title) {
    findings.push({
      url: input.url,
      severity: "error",
      code: "MISSING_TITLE",
      message:
        "No <title> was detected.",
    });
  } else if (
    input.title.length > 65
  ) {
    findings.push({
      url: input.url,
      severity: "warning",
      code: "LONG_TITLE",
      message:
        `Title is ${input.title.length} characters.`,
    });
  }

  if (!input.description) {
    findings.push({
      url: input.url,
      severity: "warning",
      code:
        "MISSING_DESCRIPTION",
      message:
        "Meta description was not detected.",
    });
  }

  if (!input.canonical) {
    findings.push({
      url: input.url,
      severity: "error",
      code:
        "MISSING_CANONICAL",
      message:
        "Canonical link was not detected.",
    });
  }

  if (
    input.robots
      ?.toLowerCase()
      .includes("noindex")
  ) {
    findings.push({
      url: input.url,
      severity: "warning",
      code: "NOINDEX",
      message:
        "Page declares noindex.",
    });
  }

  if (
    input.hreflangCount === 0
  ) {
    findings.push({
      url: input.url,
      severity: "warning",
      code:
        "MISSING_HREFLANG",
      message:
        "No hreflang alternate links were detected.",
    });
  }

  if (input.h1Count === 0) {
    findings.push({
      url: input.url,
      severity: "error",
      code: "MISSING_H1",
      message:
        "No H1 was detected.",
    });
  } else if (
    input.h1Count > 1
  ) {
    findings.push({
      url: input.url,
      severity: "warning",
      code: "MULTIPLE_H1",
      message:
        `${input.h1Count} H1 elements were detected.`,
    });
  }

  if (
    findings.length === 0
  ) {
    findings.push({
      url: input.url,
      severity: "info",
      code: "PASS",
      message:
        "No basic technical SEO issue detected by the Phase 2 read-only audit.",
    });
  }

  return findings;
}

async function getSitemapUrls(
  siteUrl: string,
  limit: number
) {
  const sitemapUrl =
    `${siteUrl}/sitemap.xml`;

  const response =
    await fetch(sitemapUrl, {
      cache: "no-store",
      headers: {
        "user-agent":
          "RAHVAR-TIRE-SEO-AUDIT/1.0",
      },
    });

  if (!response.ok) {
    throw new Error(
      `Could not read sitemap.xml (${response.status}).`
    );
  }

  const xml =
    await response.text();

  const urls =
    Array.from(
      xml.matchAll(
        /<loc>(.*?)<\/loc>/gi
      )
    )
      .map(
        (match) =>
          match[1]
            .replaceAll(
              "&amp;",
              "&"
            )
            .trim()
      )
      .filter(Boolean)
      .filter(
        (url) =>
          sameOrigin(
            siteUrl,
            url
          )
      );

  return Array.from(
    new Set(urls)
  ).slice(0, limit);
}

async function auditPage(
  url: string
): Promise<SeoPageAudit> {
  const response =
    await fetch(url, {
      cache: "no-store",
      redirect: "follow",
      headers: {
        "user-agent":
          "RAHVAR-TIRE-SEO-AUDIT/1.0",
      },
    });

  const html =
    await response.text();

  const title =
    getTagContent(
      html,
      /<title[^>]*>([\s\S]*?)<\/title>/i
    );

  const description =
    getTagContent(
      html,
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i
    ) ??
    getTagContent(
      html,
      /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i
    );

  const canonical =
    getTagContent(
      html,
      /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i
    ) ??
    getTagContent(
      html,
      /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["'][^>]*>/i
    );

  const robots =
    getTagContent(
      html,
      /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["'][^>]*>/i
    ) ??
    getTagContent(
      html,
      /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']robots["'][^>]*>/i
    );

  const hreflangCount =
    countMatches(
      html,
      /<link[^>]+hreflang=["'][^"']+["'][^>]*>/gi
    );

  const h1Count =
    countMatches(
      html,
      /<h1\b[^>]*>/gi
    );

  const base = {
    url,
    status:
      response.status,
    title,
    description,
    canonical,
    robots,
    hreflangCount,
    h1Count,
  };

  return {
    ...base,
    findings:
      pageFindings(base),
  };
}

export async function runSeoAudit(input: {
  siteUrl: string;
  limit?: number;
}): Promise<SeoAuditResult> {
  const siteUrl =
    normalizeSiteUrl(
      input.siteUrl
    );

  const limit =
    Math.min(
      Math.max(
        input.limit ?? 12,
        1
      ),
      30
    );

  const urls =
    await getSitemapUrls(
      siteUrl,
      limit
    );

  const pages:
    SeoPageAudit[] = [];

  for (const url of urls) {
    try {
      pages.push(
        await auditPage(url)
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unknown fetch error.";

      pages.push({
        url,
        status: 0,
        title: null,
        description: null,
        canonical: null,
        robots: null,
        hreflangCount: 0,
        h1Count: 0,
        findings: [
          {
            url,
            severity: "error",
            code:
              "AUDIT_FETCH_FAILED",
            message,
          },
        ],
      });
    }
  }

  const allFindings =
    pages.flatMap(
      (page) =>
        page.findings
    );

  return {
    auditedAt:
      new Date().toISOString(),
    siteUrl,
    pagesAudited:
      pages.length,
    pages,
    summary: {
      errors:
        allFindings.filter(
          (item) =>
            item.severity ===
            "error"
        ).length,
      warnings:
        allFindings.filter(
          (item) =>
            item.severity ===
            "warning"
        ).length,
      info:
        allFindings.filter(
          (item) =>
            item.severity ===
            "info"
        ).length,
    },
  };
}
