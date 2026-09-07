import { NextResponse } from "next/server";
import { isAgentAdminAuthorized } from "@/agents/adminAuth";
import { runResearchAudit } from "@/agents/research/audit";
export const runtime="nodejs";
export async function POST(request:Request){
  const auth=isAgentAdminAuthorized(request); if(!auth.allowed) return NextResponse.json({ok:false,error:auth.reason},{status:401});
  try{ const body=await request.json() as {urls?:string[]}; return NextResponse.json({ok:true,agent:"research",mode:"read-only-url-research",result:await runResearchAudit(body.urls??[])}); }
  catch(error){ return NextResponse.json({ok:false,error:error instanceof Error?error.message:"Research agent failed."},{status:500}); }
}
