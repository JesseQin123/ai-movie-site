import { NextRequest, NextResponse } from "next/server";

const VISITOR_COOKIE = "patw_vid";

function randomId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // 1) 保证每个访客都有一个 visitor cookie（在第一次请求时种下）
  if (!req.cookies.get(VISITOR_COOKIE)) {
    res.cookies.set(VISITOR_COOKIE, randomId(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 365,
      path: "/"
    });
  }

  // 2) /admin 简单密码门（cookie: patw_admin == ADMIN_PASSWORD）
  const url = req.nextUrl;
  const isAdminArea =
    url.pathname.startsWith("/admin") && url.pathname !== "/admin/login";
  if (isAdminArea) {
    const adminCookie = req.cookies.get("patw_admin")?.value;
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected || adminCookie !== expected) {
      const loginUrl = url.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.searchParams.set("from", url.pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
