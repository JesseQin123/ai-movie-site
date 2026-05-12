"use client";

import { useMemo, useState } from "react";
import type { TechWeekEvent } from "@/content/techweek-events";

const DAY_LABELS: Record<string, string> = {
  "2026-06-01": "Mon · 6/1",
  "2026-06-02": "Tue · 6/2",
  "2026-06-03": "Wed · 6/3",
  "2026-06-04": "Thu · 6/4",
  "2026-06-05": "Fri · 6/5",
  "2026-06-06": "Sat · 6/6",
  "2026-06-07": "Sun · 6/7"
};

const TOPIC_OPTIONS = [
  "AI / Agents / GenAI",
  "AI infra / devtools / cloud",
  "Founder fundraising / VC",
  "Consumer / creative / media",
  "GTM / marketing / creator",
  "Health / bio / wellness",
  "Climate / deeptech / hardware",
  "Fintech / finance",
  "Diversity / women / international"
];

const FORMAT_OPTIONS = [
  { v: "technical_talk_workshop", label: "技术 talk / workshop" },
  { v: "fundraising_vc", label: "Fundraising / VC" },
  { v: "community_networking", label: "社群 networking" },
  { v: "product_demo_showcase", label: "Product demo" },
  { v: "wellness_social", label: "Wellness / social" }
];

export function TechWeekCalendar({ events }: { events: TechWeekEvent[] }) {
  const [day, setDay] = useState<string>("ALL");
  const [topic, setTopic] = useState<string>("ALL");
  const [format, setFormat] = useState<string>("ALL");
  const [hideInvite, setHideInvite] = useState(true);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(60);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (day !== "ALL" && e.date !== day) return false;
      if (topic !== "ALL" && !e.topics.includes(topic)) return false;
      if (format !== "ALL" && !e.formats.includes(format)) return false;
      if (hideInvite && e.inviteOnly) return false;
      if (q) {
        const hay = (
          e.name + " " + e.company + " " + e.location + " " + e.blurb
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, day, topic, format, hideInvite, query]);

  const visible = filtered.slice(0, limit);

  const reset = () => {
    setDay("ALL");
    setTopic("ALL");
    setFormat("ALL");
    setHideInvite(true);
    setQuery("");
    setLimit(60);
  };

  return (
    <div>
      {/* Filter bar */}
      <div className="rounded-2xl border border-line bg-white p-5 md:p-6 sticky top-16 z-30 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <Pill active={day === "ALL"} onClick={() => setDay("ALL")}>
            全部 7 天
          </Pill>
          {Object.entries(DAY_LABELS).map(([d, l]) => (
            <Pill key={d} active={day === d} onClick={() => setDay(d)}>
              {l}
            </Pill>
          ))}
        </div>

        <div className="mt-4 grid md:grid-cols-[1fr_1fr_1fr_auto] gap-3">
          <Select label="主题" value={topic} onChange={setTopic}>
            <option value="ALL">全部主题</option>
            {TOPIC_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          <Select label="形式" value={format} onChange={setFormat}>
            <option value="ALL">全部形式</option>
            {FORMAT_OPTIONS.map((f) => (
              <option key={f.v} value={f.v}>
                {f.label}
              </option>
            ))}
          </Select>
          <input
            type="search"
            placeholder="搜索活动名 / 主办方 / 地点"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border border-line rounded-xl px-4 py-2.5 focus:outline-none focus:border-ink text-sm"
          />
          <label className="flex items-center gap-2 text-sm text-ink-soft px-2">
            <input
              type="checkbox"
              checked={hideInvite}
              onChange={(e) => setHideInvite(e.target.checked)}
              className="accent-accent w-4 h-4"
            />
            隐藏 invite-only
          </label>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="text-ink-muted">
            <span className="text-ink font-medium">{filtered.length}</span> 个活动符合筛选
            {filtered.length > visible.length && (
              <>
                {" "}· 已显示 {visible.length}
              </>
            )}
          </div>
          <button
            onClick={reset}
            className="text-ink-muted hover:text-ink underline underline-offset-4"
          >
            重置筛选
          </button>
        </div>
      </div>

      {/* Results list */}
      <div className="mt-8 grid gap-3">
        {visible.length === 0 && (
          <div className="border border-line rounded-2xl p-10 text-center text-ink-muted">
            没有符合的活动。换一个筛选条件试试。
          </div>
        )}
        {visible.map((e) => (
          <EventCard key={e.id} e={e} />
        ))}
      </div>

      {filtered.length > visible.length && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setLimit((l) => l + 60)}
            className="border border-line bg-white px-6 py-3 rounded-full text-sm hover:border-ink"
          >
            再看 60 个 ({filtered.length - visible.length} 还有)
          </button>
        </div>
      )}
    </div>
  );
}

function Pill({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
        active
          ? "bg-ink text-paper border-ink"
          : "bg-white text-ink-soft border-line hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Select({
  label,
  value,
  onChange,
  children
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative block">
      <span className="absolute left-3 -top-2 px-1 text-[10px] uppercase tracking-widest text-ink-muted bg-white">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-line rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ink appearance-none"
      >
        {children}
      </select>
    </label>
  );
}

export function EventCard({ e }: { e: TechWeekEvent }) {
  const dayLabel = DAY_LABELS[e.date]?.split(" · ")[0] || e.date;
  return (
    <a
      href={e.url || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border border-line rounded-2xl bg-white p-5 md:p-6 hover:border-ink transition-colors"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-ink-muted">
        <span className="font-mono text-ink">{dayLabel} · {e.time}</span>
        <span>·</span>
        <span>{e.location || "TBD"}</span>
        {e.inviteOnly && (
          <span className="ml-auto inline-block px-2 py-0.5 rounded bg-ink text-paper text-[10px] uppercase tracking-widest">
            Invite-only
          </span>
        )}
      </div>
      <div className="mt-2 text-lg font-medium leading-snug group-hover:text-accent">
        {e.name}
      </div>
      {e.company && (
        <div className="mt-1 text-sm text-ink-soft">主办：{e.company}</div>
      )}
      {e.blurb && (
        <div className="mt-3 text-sm text-ink-soft leading-relaxed line-clamp-2">
          {e.blurb}
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {e.topics.slice(0, 3).map((t) => (
          <span
            key={t}
            className="text-[11px] px-2 py-1 rounded-full bg-paper border border-line text-ink-soft"
          >
            {t}
          </span>
        ))}
        {e.formats.slice(0, 2).map((f) => (
          <span
            key={f}
            className="text-[11px] px-2 py-1 rounded-full bg-ink/[0.04] text-ink-soft"
          >
            {f.replace(/_/g, " ")}
          </span>
        ))}
      </div>
    </a>
  );
}
