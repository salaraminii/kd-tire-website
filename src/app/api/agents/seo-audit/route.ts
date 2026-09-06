import {
  NextResponse,
} from "next/server";

import {
  isAgentAdminAuthorized,
} from "@/agents/adminAuth";
import {
  runSeoAudit,
} from "@/agents/seo/audit";
import {
  SITE_CONFIG,
} from "@/config/site";

export const runtime =
  "nodejs";

export async function POST(
  request: Request
) {
  const auth =
    isAgentAdminAuthorized(
      request
    );

  if (!auth.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          auth.reason,
      },
      {
        status: 401,
      }
    );
  }

  let body: {
    siteUrl?: string;
    limit?: number;
  } = {};

  try {
    body =
      await request.json();
  } catch {
    // Empty body is allowed.
  }

  const siteUrl =
    body.siteUrl?.trim() ||
    SITE_CONFIG.siteUrl;

  try {
    const result =
      await runSeoAudit({
        siteUrl,
        limit:
          body.limit,
      });

    return NextResponse.json({
      ok: true,
      agent: "seo",
      mode: "read-only",
      result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "SEO audit failed.",
      },
      {
        status: 500,
      }
    );
  }
}
