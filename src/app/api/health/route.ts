import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    readiness: {
      aiKeyPresent: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
      supabasePresent: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY),
    },
  });
}
