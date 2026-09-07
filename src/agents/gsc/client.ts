import { createSign } from "node:crypto";
import type { GscPerformanceResult, GscRow } from "../types";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

function base64Url(input: string | Buffer) {
  return Buffer.from(input).toString("base64").replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function getCredentials() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawPrivateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  const property = process.env.GSC_PROPERTY_URL;
  if (!email || !rawPrivateKey || !property) {
    throw new Error("Search Console is not configured. Set GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY and GSC_PROPERTY_URL.");
  }
  return { email, privateKey: rawPrivateKey.replace(/\\n/g, "\n"), property };
}

function createJwt(email: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(JSON.stringify({ iss: email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }));
  const unsigned = `${header}.${payload}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned); signer.end();
  return `${unsigned}.${base64Url(signer.sign(privateKey))}`;
}

async function getAccessToken() {
  const { email, privateKey } = getCredentials();
  const body = new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: createJwt(email, privateKey) });
  const response = await fetch(TOKEN_URL, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body, cache: "no-store" });
  const payload = await response.json() as { access_token?: string; error?: string; error_description?: string };
  if (!response.ok || !payload.access_token) throw new Error(payload.error_description ?? payload.error ?? "Could not obtain Google access token.");
  return payload.access_token;
}

function isoDate(date: Date) { return date.toISOString().slice(0, 10); }
function getDefaultRange() {
  const end = new Date(); end.setUTCDate(end.getUTCDate() - 2);
  const start = new Date(end); start.setUTCDate(start.getUTCDate() - 27);
  return { startDate: isoDate(start), endDate: isoDate(end) };
}

export async function testSearchConsoleConnection() {
  const { property } = getCredentials();
  const token = await getAccessToken();
  const response = await fetch("https://www.googleapis.com/webmasters/v3/sites", { headers: { authorization: `Bearer ${token}` }, cache: "no-store" });
  const payload = await response.json() as { siteEntry?: Array<{ siteUrl?: string; permissionLevel?: string }>; error?: { message?: string } };
  if (!response.ok) throw new Error(payload.error?.message ?? "Search Console connection test failed.");
  const entry = payload.siteEntry?.find((site) => site.siteUrl === property);
  if (!entry) throw new Error(`The service account can authenticate, but it does not have access to ${property}. Add the service-account email as a Search Console user for this property.`);
  return { ok: true, property, permissionLevel: entry.permissionLevel ?? "unknown" };
}

export async function fetchSearchConsolePerformance(input?: { startDate?: string; endDate?: string; rowLimit?: number }): Promise<GscPerformanceResult> {
  const { property } = getCredentials();
  const token = await getAccessToken();
  const defaults = getDefaultRange();
  const startDate = input?.startDate ?? defaults.startDate;
  const endDate = input?.endDate ?? defaults.endDate;
  const rowLimit = Math.min(Math.max(input?.rowLimit ?? 100, 1), 500);
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`;
  const response = await fetch(endpoint, { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify({ startDate, endDate, dimensions: ["query", "page"], rowLimit }), cache: "no-store" });
  const payload = await response.json() as { rows?: Array<{ keys?: string[]; clicks?: number; impressions?: number; ctr?: number; position?: number }>; error?: { message?: string } };
  if (!response.ok) throw new Error(payload.error?.message ?? "Search Console performance request failed.");
  const rows: GscRow[] = (payload.rows ?? []).map((row) => ({ query: row.keys?.[0] ?? "", page: row.keys?.[1] ?? "", clicks: row.clicks ?? 0, impressions: row.impressions ?? 0, ctr: row.ctr ?? 0, position: row.position ?? 0 }));
  const clicks = rows.reduce((s,r)=>s+r.clicks,0), impressions = rows.reduce((s,r)=>s+r.impressions,0);
  const ctr = impressions > 0 ? clicks / impressions : 0;
  const weighted = rows.reduce((s,r)=>s+r.position*Math.max(r.impressions,1),0), weight = rows.reduce((s,r)=>s+Math.max(r.impressions,1),0);
  return { property, startDate, endDate, fetchedAt: new Date().toISOString(), rows, summary: { clicks, impressions, ctr, averagePosition: weight > 0 ? weighted/weight : 0 } };
}
