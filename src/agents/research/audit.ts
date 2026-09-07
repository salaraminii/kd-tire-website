import type { ResearchFinding, ResearchResult } from "../types";
function textContent(html:string){ return html.replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); }
function matchContent(html:string,patterns:RegExp[]){ for(const pattern of patterns){ const m=html.match(pattern); if(m?.[1]) return m[1].replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); } return null; }
async function researchUrl(url:string):Promise<ResearchFinding>{
  const response=await fetch(url,{cache:"no-store",redirect:"follow",headers:{"user-agent":"RAHVAR-TIRE-RESEARCH-AGENT/1.0"},signal:AbortSignal.timeout(15000)});
  const html=await response.text();
  const title=matchContent(html,[/<title[^>]*>([\s\S]*?)<\/title>/i]);
  const description=matchContent(html,[/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i,/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i]);
  const h1=matchContent(html,[/<h1\b[^>]*>([\s\S]*?)<\/h1>/i]);
  const text=textContent(html), wordCount=text?text.split(/\s+/).length:0, notes:string[]=[];
  if(!title) notes.push("No title detected."); if(!description) notes.push("No meta description detected."); if(!h1) notes.push("No H1 detected."); if(wordCount<150) notes.push("Very little visible text was detected.");
  return {url,status:response.status,title,description,h1,wordCount,notes};
}
export async function runResearchAudit(urls:string[]):Promise<ResearchResult>{
  const clean=Array.from(new Set(urls.map(u=>u.trim()).filter(Boolean))).slice(0,5); if(!clean.length) throw new Error("Add at least one public URL for research.");
  const findings:ResearchFinding[]=[];
  for(const url of clean){ try{ const parsed=new URL(url); if(!["http:","https:"].includes(parsed.protocol)) throw new Error("Only HTTP/HTTPS URLs are allowed."); findings.push(await researchUrl(parsed.toString())); }catch(error){ findings.push({url,status:0,title:null,description:null,h1:null,wordCount:0,notes:[error instanceof Error?error.message:"Research fetch failed."]}); } }
  return {researchedAt:new Date().toISOString(),targets:findings.length,findings};
}
