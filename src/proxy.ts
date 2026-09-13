import type {NextRequest} from "next/server";
import {NextResponse} from "next/server";

const locales = ["fa", "en", "ar"] as const;
type Locale = (typeof locales)[number];

function isLocale(value: string | undefined): value is Locale {
  return value === "fa" || value === "en" || value === "ar";
}

function detectLocale(request: NextRequest): Locale {
  const savedLocale = request.cookies.get("NEXT_LOCALE")?.value;

  if (isLocale(savedLocale)) {
    return savedLocale;
  }

  const acceptLanguage =
    request.headers.get("accept-language")?.toLowerCase() || "";

  const languageOrder = acceptLanguage
    .split(",")
    .map((part) => part.trim().split(";")[0]?.split("-")[0])
    .filter(Boolean);

  for (const language of languageOrder) {
    if (isLocale(language)) {
      return language;
    }
  }

  return "fa";
}

export function proxy(request: NextRequest) {
  const {pathname} = request.nextUrl;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/llms.txt" ||
    pathname === "/ai-manifest.json" ||
    /\.[a-z0-9]+$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    const response = NextResponse.next();

    if (request.cookies.get("NEXT_LOCALE")?.value !== firstSegment) {
      response.cookies.set("NEXT_LOCALE", firstSegment, {
        maxAge: 60 * 60 * 24 * 365,
        path: "/",
        sameSite: "lax",
      });
    }

    return response;
  }

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();

  url.pathname =
    pathname === "/"
      ? `/${locale}`
      : `/${locale}${pathname}`;

  const response = NextResponse.redirect(url, 307);

  response.cookies.set("NEXT_LOCALE", locale, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
