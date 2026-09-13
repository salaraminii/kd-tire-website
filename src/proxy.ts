import type {NextRequest} from "next/server";
import {NextResponse} from "next/server";

const locales = ["fa", "en", "ar"] as const;
type Locale = (typeof locales)[number];

const fallbackSiteUrl =
  "https://kd-tire-website.vercel.app";

function isLocale(
  value: string | undefined
): value is Locale {
  return (
    value === "fa" ||
    value === "en" ||
    value === "ar"
  );
}

function detectLocale(
  request: NextRequest
): Locale {
  const savedLocale =
    request.cookies.get(
      "NEXT_LOCALE"
    )?.value;

  if (isLocale(savedLocale)) {
    return savedLocale;
  }

  const acceptLanguage =
    request.headers
      .get("accept-language")
      ?.toLowerCase() || "";

  const languageOrder =
    acceptLanguage
      .split(",")
      .map(
        (part) =>
          part
            .trim()
            .split(";")[0]
            ?.split("-")[0]
      )
      .filter(Boolean);

  for (
    const language of
      languageOrder
  ) {
    if (
      isLocale(language)
    ) {
      return language;
    }
  }

  return "fa";
}

function canonicalSiteUrl() {
  const configured =
    process.env
      .NEXT_PUBLIC_SITE_URL
      ?.trim();

  try {
    return new URL(
      configured ||
        fallbackSiteUrl
    );
  } catch {
    return new URL(
      fallbackSiteUrl
    );
  }
}

function requestHostname(
  request: NextRequest
) {
  const forwardedHost =
    request.headers
      .get("x-forwarded-host")
      ?.split(",")[0]
      ?.trim();

  return (
    forwardedHost ||
    request.nextUrl.hostname
  )
    .split(":")[0]
    .toLowerCase();
}

function isCanonicalHost(
  request: NextRequest
) {
  return (
    requestHostname(
      request
    ) ===
    canonicalSiteUrl()
      .hostname
      .toLowerCase()
  );
}

function shouldEnforceCanonicalHost() {
  return (
    process.env
      .ENFORCE_CANONICAL_HOST ===
    "true"
  );
}

function addHostIndexingHeaders(
  request: NextRequest,
  response: NextResponse
) {
  if (
    !isCanonicalHost(
      request
    )
  ) {
    response.headers.set(
      "X-Robots-Tag",
      "noindex, nofollow, noarchive"
    );
  }

  return response;
}

function canonicalHostRedirect(
  request: NextRequest
) {
  if (
    isCanonicalHost(
      request
    ) ||
    !shouldEnforceCanonicalHost()
  ) {
    return null;
  }

  const canonical =
    canonicalSiteUrl();

  const target =
    request.nextUrl.clone();

  target.protocol =
    canonical.protocol;

  target.hostname =
    canonical.hostname;

  target.port =
    canonical.port;

  return NextResponse.redirect(
    target,
    308
  );
}

function nextResponse(
  request: NextRequest
) {
  return addHostIndexingHeaders(
    request,
    NextResponse.next()
  );
}

export function proxy(
  request: NextRequest
) {
  /*
   * Final-domain mode:
   * once ENFORCE_CANONICAL_HOST=true, every alternate Vercel/demo
   * hostname permanently redirects to NEXT_PUBLIC_SITE_URL while
   * preserving path and query string.
   */
  const hostRedirect =
    canonicalHostRedirect(
      request
    );

  if (hostRedirect) {
    return hostRedirect;
  }

  const {pathname} =
    request.nextUrl;

  if (
    pathname.startsWith(
      "/api/"
    ) ||
    pathname.startsWith(
      "/_next/"
    ) ||
    pathname ===
      "/favicon.ico" ||
    pathname ===
      "/robots.txt" ||
    pathname ===
      "/sitemap.xml" ||
    pathname ===
      "/llms.txt" ||
    pathname ===
      "/ai-manifest.json" ||
    /\.[a-z0-9]+$/i.test(
      pathname
    )
  ) {
    return nextResponse(
      request
    );
  }

  const firstSegment =
    pathname.split("/")[1];

  if (
    isLocale(firstSegment)
  ) {
    const response =
      nextResponse(
        request
      );

    if (
      request.cookies.get(
        "NEXT_LOCALE"
      )?.value !==
      firstSegment
    ) {
      response.cookies.set(
        "NEXT_LOCALE",
        firstSegment,
        {
          maxAge:
            60 *
            60 *
            24 *
            365,
          path: "/",
          sameSite:
            "lax",
        }
      );
    }

    return response;
  }

  const locale =
    detectLocale(
      request
    );

  const url =
    request.nextUrl.clone();

  url.pathname =
    pathname === "/"
      ? `/${locale}`
      : `/${locale}${pathname}`;

  const response =
    NextResponse.redirect(
      url,
      307
    );

  /*
   * A locale redirect on a non-canonical hostname must still remain
   * non-indexable until final-domain redirect enforcement is enabled.
   */
  addHostIndexingHeaders(
    request,
    response
  );

  response.cookies.set(
    "NEXT_LOCALE",
    locale,
    {
      maxAge:
        60 *
        60 *
        24 *
        365,
      path: "/",
      sameSite:
        "lax",
    }
  );

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
