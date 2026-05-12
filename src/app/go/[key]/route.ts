import { NextRequest, NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";
import { getOrCreateVisitorId } from "@/lib/visitor";
import { SITE, type OutboundKey } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 通用出站跳转 + 记录通道。
 *  /go/svaiff_official  → 跳到 SVAIFF 官网
 *  /go/svaiff_submit    → 跳到 SVAIFF 报名页
 *
 * 之所以走我们这里中转，是为了在数据库里留下"是 X 访客点出去的"这条记录，
 * 这样即使他在官方网站完成报名，我们也能算到自己头上。
 */
export async function GET(
  req: NextRequest,
  { params }: { params: { key: string } }
) {
  const key = params.key as OutboundKey;
  const target = SITE.outbound[key];

  if (!target) {
    return NextResponse.json({ error: "Unknown outbound destination" }, { status: 404 });
  }

  try {
    const visitor_id = getOrCreateVisitorId();
    const supa = getServerSupabase();
    await supa.from("outbound_clicks").insert({
      visitor_id,
      destination: key,
      url: target.url
    });
  } catch (err) {
    console.error("outbound log error:", err);
    // 即使记录失败也要让用户跳转，不要卡住用户体验
  }

  return NextResponse.redirect(target.url, { status: 302 });
}
