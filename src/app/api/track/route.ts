import { NextRequest, NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getOrCreateVisitorId, getRequestMeta } from "@/lib/visitor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 客户端进入页面后调一次 → 写一条 visit_event。
 * Body: { page: string, utm?: Record<string,string> }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const page = typeof body?.page === "string" ? body.page : "/";
    const utm = body?.utm && typeof body.utm === "object" ? body.utm : {};

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const visitor_id = getOrCreateVisitorId();
    const { user_agent, referrer } = getRequestMeta();

    const supa = getServerSupabase();
    const { error } = await supa.from("visit_events").insert({
      visitor_id,
      page,
      referrer,
      user_agent,
      utm
    });
    if (error) console.error("track insert error:", error);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("track error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
