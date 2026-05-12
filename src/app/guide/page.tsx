import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { Marquee } from "@/components/Marquee";
import { TechWeekCalendar, EventCard } from "@/components/TechWeekCalendar";
import { TECHWEEK_EVENTS } from "@/content/techweek-events";
import { PERSONAS } from "@/content/personas";
import { pickForPersona, summarize } from "@/lib/persona-picks";

export const metadata = {
  title: "NYC AI Tech Week 攻略",
  description:
    "1232 场活动 · 7 天 · 9 大主题。按身份找推荐，按日找精彩，搜索 + 筛选所有公开活动。"
};

const MARQUEE = [
  "NYC TECH WEEK · 2026.06.01 → 06.07",
  "1,232 EVENTS · 9 TOPICS",
  "FOUNDER · INVESTOR · BUILDER · CREATOR",
  "AI / AGENTS / GENAI",
  "CONSUMER / CREATIVE / MEDIA"
];

const DAY_LABELS: Record<string, { d: string; sub: string }> = {
  "2026-06-01": { d: "Mon 6/1", sub: "暖场 · 137 场" },
  "2026-06-02": { d: "Tue 6/2", sub: "高潮第一天 · 294 场" },
  "2026-06-03": { d: "Wed 6/3", sub: "全周顶峰 · 311 场" },
  "2026-06-04": { d: "Thu 6/4", sub: "高密度 · 287 场" },
  "2026-06-05": { d: "Fri 6/5", sub: "收尾 · 117 场" },
  "2026-06-06": { d: "Sat 6/6", sub: "周末场 · 64 场" },
  "2026-06-07": { d: "Sun 6/7", sub: "尾声 · 22 场" }
};

export default function GuidePage() {
  const stats = summarize(TECHWEEK_EVENTS);

  // Per-day picks: top 3 highest-signal events per day (公开 + 有公司名 + 有 blurb)
  const byDay = stats.days.map(([date]) => {
    const dayEvents = TECHWEEK_EVENTS.filter((e) => e.date === date);
    const picks = dayEvents
      .filter((e) => !e.inviteOnly && e.company && e.blurb)
      .sort((a, b) => {
        // Prefer AI / Founder / Demo events as "highlights"
        const score = (e: typeof a) =>
          (e.topics.includes("AI / Agents / GenAI") ? 2 : 0) +
          (e.topics.includes("Founder fundraising / VC") ? 1 : 0) +
          (e.formats.includes("product_demo_showcase") ? 2 : 0);
        return score(b) - score(a);
      })
      .slice(0, 3);
    return { date, picks };
  });

  return (
    <>
      <AutoTrack page="/guide" />

      {/* HERO */}
      <section className="cinematic">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-20">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">
            NYC Tech Week 2026 · 6/1 → 6/7
          </div>
          <h1 className="text-5xl md:text-[104px] font-semibold tracking-tighter2 leading-[0.96] text-white">
            一周里
            <br />
            <span className="text-gold">看什么、见谁、去哪。</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-white/75 max-w-3xl leading-relaxed">
            我们整理了纽约 Tech Week 全周
            <span className="text-white font-semibold mx-1">{stats.total}</span>
            场活动 ——
            按身份给推荐，按日找精彩，按主题/形式快速筛选。
          </p>

          {/* Stats strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <Stat n={stats.total.toLocaleString()} label="活动总数" />
            <Stat n="7" label="天" />
            <Stat n={(stats.total - stats.inviteOnly).toLocaleString()} label="公开活动（非 invite-only）" />
            <Stat n={String(PERSONAS.length)} label="身份推荐" />
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="#personas"
              className="bg-gold text-ink px-7 py-3.5 rounded-full text-base font-medium hover:opacity-90"
            >
              按身份找推荐
            </Link>
            <Link
              href="#daily"
              className="border border-white/25 text-white px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              按日看精彩
            </Link>
            <Link
              href="#calendar"
              className="border border-white/15 text-white/85 px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              全部活动 + 筛选
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <Marquee items={MARQUEE} />
        </div>
      </section>

      {/* TOP TOPICS — week pulse */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Week pulse
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter2 mb-10">
            今年大家在聊什么。
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {stats.topTopics.map(([t, n]) => {
              const pct = (n / stats.total) * 100;
              return (
                <div key={t} className="border-t border-ink pt-4">
                  <div className="text-xs text-ink-muted">{t}</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="text-2xl font-semibold tracking-tightish">{n}</div>
                    <div className="text-xs text-ink-muted font-mono">
                      {pct.toFixed(0)}%
                    </div>
                  </div>
                  <div className="mt-2 h-1 bg-line rounded">
                    <div className="h-1 bg-ink rounded" style={{ width: `${pct * 1.5}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PERSONAS */}
      <section id="personas" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            For you
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
            按身份找推荐。
          </h2>
          <p className="mt-4 text-ink-soft max-w-2xl">
            选最像你的身份，下面就是按你需求挑过的 6 个值得去的活动。
          </p>

          {/* persona tabs */}
          <div className="mt-10 grid md:grid-cols-3 lg:grid-cols-4 gap-3">
            {PERSONAS.map((p) => (
              <a
                key={p.key}
                href={`#persona-${p.key}`}
                className="border border-line rounded-2xl bg-white p-5 hover:border-ink transition-colors"
              >
                <div className="text-2xl">{p.emoji}</div>
                <div className="mt-2 text-base font-medium">{p.label}</div>
                <div className="mt-1 text-sm text-ink-muted">{p.pitch}</div>
              </a>
            ))}
          </div>

          {/* persona picks */}
          <div className="mt-16 space-y-16">
            {PERSONAS.map((p) => {
              const picks = pickForPersona(TECHWEEK_EVENTS, p, 6);
              return (
                <div key={p.key} id={`persona-${p.key}`} className="scroll-mt-20">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl">{p.emoji}</span>
                      <h3 className="text-2xl md:text-3xl font-semibold tracking-tightish">
                        {p.label}
                      </h3>
                    </div>
                    <Link
                      href="#calendar"
                      className="text-sm text-ink-muted hover:text-ink underline underline-offset-4"
                    >
                      看全部 → 用筛选器
                    </Link>
                  </div>
                  <p className="text-ink-soft max-w-3xl">{p.longPitch}</p>
                  <div className="mt-6 grid md:grid-cols-2 gap-3">
                    {picks.map((e) => (
                      <EventCard key={e.id} e={e} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DAILY DIGEST */}
      <section id="daily" className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Day by day
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
            每天的精彩。
          </h2>
          <p className="mt-4 text-ink-soft max-w-2xl">
            周二 / 周三是全周顶峰（共 605 场）。每天我们挑 3 个最值得排进日程的活动。
          </p>

          <div className="mt-12 space-y-12">
            {byDay.map(({ date, picks }) => {
              const meta = DAY_LABELS[date];
              return (
                <div key={date}>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <div className="text-3xl md:text-4xl font-semibold tracking-tighter2">
                        {meta?.d || date}
                      </div>
                      <div className="mt-1 text-sm text-ink-muted">{meta?.sub}</div>
                    </div>
                    <Link
                      href={`#calendar?day=${date}`}
                      className="text-sm text-ink-muted hover:text-ink underline underline-offset-4"
                    >
                      看这天全部活动 →
                    </Link>
                  </div>
                  <div className="mt-6 grid md:grid-cols-3 gap-3">
                    {picks.map((e) => (
                      <EventCard key={e.id} e={e} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FULL CALENDAR with filters */}
      <section id="calendar" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Calendar · 1,232 events
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
            全部活动 · 自己筛。
          </h2>
          <p className="mt-4 text-ink-soft max-w-2xl">
            按日、按主题、按形式过滤。默认隐藏 invite-only。点开活动直达 Partiful 报名。
          </p>

          <div className="mt-10">
            <TechWeekCalendar events={TECHWEEK_EVENTS} />
          </div>
        </div>
      </section>

      {/* UNLOCK — keep email gate at bottom */}
      <section id="unlock" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-16">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">
              Updates by email
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              留个邮箱
              <br />
              我们持续更新发给你。
            </h2>
            <p className="mt-6 text-white/75 max-w-md leading-relaxed">
              本页根据 Tech Week 官方数据生成。Tech Week 期间我们会持续更新：场地变动、嘉宾追加、
              5/30 Pre-Week 现场动线、SVAIFF 纽约赛区进展。
            </p>
          </div>
          <div className="self-center w-full">
            <RegisterForm
              source="guide_unlock"
              page="/guide"
              cta="发我后续更新"
              successText="✓ 已订阅。后续更新会发到你邮箱。"
              showName
              variant="dark"
            />
            <Link
              href="/film-festival"
              className="mt-6 inline-block text-white/70 underline underline-offset-4 hover:text-white text-sm"
            >
              对 AI 电影节投稿感兴趣？看纽约站详情 →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="text-3xl md:text-4xl font-semibold tracking-tighter2 text-white">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-widest text-white/55">{label}</div>
    </div>
  );
}
