import { cookies, headers } from "next/headers";

const VISITOR_COOKIE = "patw_vid";

function randomId(): string {
  // 16 bytes hex = 32 chars，足够无碰撞
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * 读取 / 创建访客 cookie。仅供 Server Components / Route Handlers 调用。
 * （middleware 也会保证 cookie 存在，但这里再兜底一次。）
 */
export function getOrCreateVisitorId(): string {
  const jar = cookies();
  const existing = jar.get(VISITOR_COOKIE)?.value;
  if (existing) return existing;
  const id = randomId();
  jar.set(VISITOR_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365, // 1 年
    path: "/"
  });
  return id;
}

export function getVisitorId(): string | undefined {
  return cookies().get(VISITOR_COOKIE)?.value;
}

export function getRequestMeta() {
  const h = headers();
  return {
    user_agent: h.get("user-agent") ?? undefined,
    referrer: h.get("referer") ?? undefined
  };
}

export const VISITOR_COOKIE_NAME = VISITOR_COOKIE;
