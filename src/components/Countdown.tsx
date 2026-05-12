"use client";

import { useEffect, useState } from "react";

const TARGET = new Date("2026-05-30T13:00:00-04:00").getTime();

function diff(target: number) {
  const now = Date.now();
  const ms = Math.max(0, target - now);
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s, ms };
}

export function Countdown({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [t, setT] = useState(diff(TARGET));
  useEffect(() => {
    const id = setInterval(() => setT(diff(TARGET)), 1000);
    return () => clearInterval(id);
  }, []);

  const labelCls =
    tone === "dark" ? "text-white/55" : "text-ink-muted";
  const valCls =
    tone === "dark"
      ? "text-white font-mono text-3xl md:text-4xl tracking-tighter2"
      : "text-ink font-mono text-3xl md:text-4xl tracking-tighter2";

  if (t.ms === 0) {
    return (
      <div className={tone === "dark" ? "text-white/70 text-sm" : "text-ink-muted text-sm"}>
        活动已开启 · LIVE NOW
      </div>
    );
  }

  return (
    <div className="flex items-end gap-6 md:gap-8">
      <Cell label="天" value={t.d} valCls={valCls} labelCls={labelCls} />
      <Cell label="时" value={t.h} valCls={valCls} labelCls={labelCls} />
      <Cell label="分" value={t.m} valCls={valCls} labelCls={labelCls} />
      <Cell label="秒" value={t.s} valCls={valCls} labelCls={labelCls} />
    </div>
  );
}

function Cell({
  label,
  value,
  valCls,
  labelCls
}: {
  label: string;
  value: number;
  valCls: string;
  labelCls: string;
}) {
  return (
    <div className="flex flex-col items-start">
      <div className={valCls}>{String(value).padStart(2, "0")}</div>
      <div className={`mt-1 text-[10px] uppercase tracking-[0.25em] ${labelCls}`}>
        {label}
      </div>
    </div>
  );
}
