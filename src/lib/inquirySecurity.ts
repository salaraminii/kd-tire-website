import type {NextRequest} from "next/server";

export const MAX_INQUIRY_BODY_BYTES = 96 * 1024;
export const MAX_RFQ_ITEMS = 50;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

type RateEntry = {
  count: number;
  resetAt: number;
};

/**
 * Best-effort in-memory limiter.
 *
 * On Vercel/serverless this protects warm instances from simple bursts,
 * but it is NOT a replacement for Vercel Firewall / distributed rate limiting.
 */
const rateStore = new Map<string, RateEntry>();

function requestIp(request: Request) {
  const forwarded =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  return (
    forwarded ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function checkInquiryRateLimit(request: Request) {
  const now = Date.now();
  const key = requestIp(request);

  const current = rateStore.get(key);

  if (!current || current.resetAt <= now) {
    rateStore.set(key, {
      count: 1,
      resetAt: now + RATE_WINDOW_MS,
    });

    return {
      allowed: true,
      retryAfterSeconds: 0,
    };
  }

  if (current.count >= RATE_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((current.resetAt - now) / 1000)
      ),
    };
  }

  current.count += 1;
  rateStore.set(key, current);

  return {
    allowed: true,
    retryAfterSeconds: 0,
  };
}

export async function parseBoundedJson(request: Request) {
  const contentType =
    request.headers.get("content-type")?.toLowerCase() || "";

  if (!contentType.includes("application/json")) {
    throw new InquirySecurityError(
      415,
      "Content-Type must be application/json."
    );
  }

  const declaredLength = Number(
    request.headers.get("content-length") || "0"
  );

  if (
    Number.isFinite(declaredLength) &&
    declaredLength > MAX_INQUIRY_BODY_BYTES
  ) {
    throw new InquirySecurityError(
      413,
      "Inquiry payload is too large."
    );
  }

  const raw = await request.text();

  if (
    new TextEncoder().encode(raw).byteLength >
    MAX_INQUIRY_BODY_BYTES
  ) {
    throw new InquirySecurityError(
      413,
      "Inquiry payload is too large."
    );
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw new InquirySecurityError(
      400,
      "Invalid JSON payload."
    );
  }
}

function configuredAllowedOrigins() {
  const origins = new Set<string>();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (siteUrl) {
    try {
      origins.add(new URL(siteUrl).origin);
    } catch {
      // Ignore malformed optional config.
    }
  }

  const vercelUrl = process.env.VERCEL_URL;

  if (vercelUrl) {
    origins.add(`https://${vercelUrl}`);
  }

  // Current production hostname while the final domain is pending.
  origins.add("https://kd-tire-website.vercel.app");

  return origins;
}

/**
 * This is browser-abuse protection, not authentication.
 * Requests without Origin are allowed because legitimate server/tool requests
 * do not always include the header.
 */
export function assertAllowedBrowserOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (!origin) {
    return;
  }

  if (
    origin.startsWith("http://localhost:") ||
    origin.startsWith("http://127.0.0.1:")
  ) {
    return;
  }

  if (!configuredAllowedOrigins().has(origin)) {
    throw new InquirySecurityError(
      403,
      "Cross-origin inquiry submission is not allowed."
    );
  }
}

export function assertStringMax(
  value: unknown,
  max: number,
  label: string
) {
  if (
    typeof value === "string" &&
    value.length > max
  ) {
    throw new InquirySecurityError(
      400,
      `${label} is too long.`
    );
  }
}

export function assertFiniteNumberRange(
  value: unknown,
  min: number,
  max: number,
  label: string
) {
  if (value === undefined || value === null) {
    return;
  }

  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < min ||
    value > max
  ) {
    throw new InquirySecurityError(
      400,
      `${label} is outside the accepted range.`
    );
  }
}

export class InquirySecurityError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "InquirySecurityError";
    this.status = status;
  }
}
