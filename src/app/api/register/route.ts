import { NextRequest, NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getOrCreateVisitorId } from "@/lib/visitor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_SOURCES = new Set([
  "guide_unlock",
  "ticket_whitelist",
  "event_signup",
  "film_festival_intent"
]);

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData().catch(() => null);
    let email = "";
    let name = "";
    let source = "guide_unlock";
    let page = "/";
    let meta: Record<string, unknown> = {};

    if (form) {
      email = String(form.get("email") || "").trim().toLowerCase();
      name = String(form.get("name") || "").trim();
      const s = String(form.get("source") || "guide_unlock");
      source = VALID_SOURCES.has(s) ? s : "guide_unlock";
      page = String(form.get("page") || "/");
    } else {
      const body = await req.json().catch(() => ({}));
      email = String(body?.email || "").trim().toLowerCase();
      name = String(body?.name || "").trim();
      const s = String(body?.source || "guide_unlock");
      source = VALID_SOURCES.has(s) ? s : "guide_unlock";
      page = String(body?.page || "/");
      meta = body?.meta && typeof body.meta === "object" ? body.meta : {};
    }

    if (!isEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "请输入有效的邮箱地址" },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      // Demo mode: pretend success so the form UX still works pre-launch.
      // When Supabase env vars land, real persistence kicks in automatically.
      return NextResponse.json({ ok: true, demo: true });
    }

    const visitor_id = getOrCreateVisitorId();
    const supa = getServerSupabase();

    // 已购票白名单：检查邮箱是否在 ticket_whitelist 里
    let whitelisted = false;
    if (source === "ticket_whitelist") {
      const { data } = await supa
        .from("ticket_whitelist")
        .select("email")
        .eq("email", email)
        .maybeSingle();
      whitelisted = !!data;
      if (!whitelisted) {
        return NextResponse.json(
          { ok: false, error: "未找到这个邮箱的购票记录。请用购票时填写的邮箱。" },
          { status: 403 }
        );
      }
    }

    const { error } = await supa.from("registrations").insert({
      email,
      name: name || null,
      source,
      page,
      visitor_id,
      meta
    });

    // 唯一索引冲突（同邮箱+同 source 重复登记）→ 当作成功处理
    if (error && !String(error.message).includes("duplicate")) {
      console.error("register insert error:", error);
      return NextResponse.json({ ok: false, error: "登记失败，请稍后再试" }, { status: 500 });
    }

    return NextResponse.json({ ok: true, whitelisted });
  } catch (err) {
    console.error("register error:", err);
    return NextResponse.json({ ok: false, error: "服务器错误" }, { status: 500 });
  }
}
