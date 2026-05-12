"use client";

import { useState } from "react";

type Source =
  | "guide_unlock"
  | "ticket_whitelist"
  | "event_signup"
  | "film_festival_intent";

export function RegisterForm({
  source,
  page,
  cta = "登记并领取攻略",
  successText = "✓ 已登记成功，攻略即将发送到你邮箱。",
  showName = false,
  variant = "light"
}: {
  source: Source;
  page: string;
  cta?: string;
  successText?: string;
  showName?: boolean;
  variant?: "light" | "dark";
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [errMsg, setErrMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrMsg("");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, name, source, page })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("err");
        setErrMsg(json?.error || "登记失败，请稍后再试");
        return;
      }
      setStatus("ok");
    } catch {
      setStatus("err");
      setErrMsg("网络错误，请稍后再试");
    }
  }

  if (status === "ok") {
    return (
      <div
        className={`rounded-2xl px-6 py-5 text-base ${
          variant === "dark"
            ? "bg-white/10 text-white border border-white/15"
            : "bg-ink text-paper"
        }`}
      >
        {successText}
      </div>
    );
  }

  const inputCls =
    variant === "dark"
      ? "flex-1 bg-transparent border border-white/25 text-white placeholder:text-white/50 px-4 py-3 rounded-xl focus:outline-none focus:border-white"
      : "flex-1 bg-white border border-line px-4 py-3 rounded-xl focus:outline-none focus:border-ink";

  const btnCls =
    variant === "dark"
      ? "bg-white text-ink px-6 py-3 rounded-xl font-medium hover:opacity-90 disabled:opacity-50"
      : "bg-ink text-paper px-6 py-3 rounded-xl font-medium hover:opacity-90 disabled:opacity-50";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      {showName && (
        <input
          type="text"
          placeholder="姓名（可选）"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputCls}
        />
      )}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
        <button type="submit" disabled={status === "loading"} className={btnCls}>
          {status === "loading" ? "提交中…" : cta}
        </button>
      </div>
      {status === "err" && (
        <div className={variant === "dark" ? "text-red-300 text-sm" : "text-red-600 text-sm"}>
          {errMsg}
        </div>
      )}
      <div className={variant === "dark" ? "text-xs text-white/60" : "text-xs text-ink-muted"}>
        我们仅在你与活动相关的范围内使用你的邮箱，不会转售。
      </div>
    </form>
  );
}
