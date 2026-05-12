"use client";

import { useEffect } from "react";

/**
 * 客户端组件：每个页面挂上后，进入页面就调用 /api/track 写一条 visit_event。
 * 这就是会议里 "进来即自动登记" 的实现 —— 哪怕用户没填表，我们也知道
 * 哪个 visitor_id 来过哪个页面。
 */
export function AutoTrack({ page }: { page: string }) {
  useEffect(() => {
    // 把 utm_* 参数也带上，方便后面看渠道
    const url = new URL(window.location.href);
    const utm: Record<string, string> = {};
    url.searchParams.forEach((value, key) => {
      if (key.startsWith("utm_")) utm[key] = value;
    });

    fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ page, utm }),
      keepalive: true
    }).catch(() => {});
  }, [page]);

  return null;
}
