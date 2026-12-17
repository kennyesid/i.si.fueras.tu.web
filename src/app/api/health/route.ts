import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    nodeVersion: process.version,
    supabaseConfigured: env.isSupabaseConfigured,
    timestamp: new Date().toISOString(),
  });
}
