import { NextResponse } from "next/server";
import { isAgentAdminAuthorized } from "@/agents/adminAuth";
import { fetchSearchConsolePerformance, testSearchConsoleConnection } from "@/agents/gsc/client";
export const runtime = "nodejs";
export async function GET(request: Request) {
  const auth = isAgentAdminAuthorized(request);
  if (!auth.allowed) return NextResponse.json({ ok:false, error:auth.reason }, { status:401 });
  try { return NextResponse.json({ ok:true, connection: await testSearchConsoleConnection() }); }
  catch (error) { return NextResponse.json({ ok:false, error:error instanceof Error ? error.message : "Search Console connection test failed." }, { status:500 }); }
}
export async function POST(request: Request) {
  const auth = isAgentAdminAuthorized(request);
  if (!auth.allowed) return NextResponse.json({ ok:false, error:auth.reason }, { status:401 });
  try {
    let body: { startDate?: string; endDate?: string; rowLimit?: number } = {};
    try { body = await request.json(); } catch {}
    return NextResponse.json({ ok:true, agent:"seo", mode:"search-console-read-only", result: await fetchSearchConsolePerformance(body) });
  } catch (error) { return NextResponse.json({ ok:false, error:error instanceof Error ? error.message : "Search Console request failed." }, { status:500 }); }
}
