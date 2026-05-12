import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { Marquee } from "@/components/Marquee";
import { SVAIFF } from "@/content/svaiff";

export const metadata = {
  title: "硅谷 AI 电影节 · 纽约站",
  description:
    "Silicon Valley AI Film Festival (SVAIFF) 纽约赛区。AI 全生成或深度参与的影像作品征集，2026 年 3 月起，2027 年 1 月硅谷总决赛。"
};

const MARQUEE = [
  "SILICON VALLEY AI FILM FESTIVAL",
  "NEW YORK EDITION · 2026",
  "BEST FILM · BEST DIRECTOR · BEST AI INNOVATION",
  "SHORT FILM · FEATURE",
  "SUBMIT · MAR 1 — OCT 1, 2026"
];

export default function FilmFestivalPage() {
  return (
    <>
      <AutoTrack page="/film-festival" />

      {/* HERO */}
      <section className="cinematic">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-20">
          <div className="flex items-center gap-3 mb-6">
            <Laurel side="left" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
              {SVAIFF.nameEn} · NYC Edition
            </span>
            <Laurel side="right" />
          </div>
          <h1 className="text-5xl md:text-[104px] font-semibold tracking-tighter2 leading-[0.96] text-white">
            硅谷 AI 电影节
            <br />
            <span className="text-gold">纽约站。</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-white/75 max-w-3xl leading-relaxed">
            {SVAIFF.intro}
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/go/svaiff_submit"
              className="bg-gold text-ink px-7 py-3.5 rounded-full text-base font-medium hover:opacity-90"
            >
              前往报名投稿 →
            </Link>
            <Link
              href="#intent"
              className="border border-white/25 text-white px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              先登记纽约赛区意向
            </Link>
            <Link
              href="/go/svaiff_official"
              className="border border-white/15 text-white/85 px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              访问 SVAIFF 官网
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <Marquee items={MARQUEE} />
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Timeline
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
            日程节奏。
          </h2>
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {SVAIFF.schedule.map((s, i) => (
              <div key={s.phase} className="border-t border-ink pt-6">
                <div className="text-xs text-ink-muted">阶段 {String(i + 1).padStart(2, "0")}</div>
                <div className="mt-2 text-2xl font-semibold tracking-tightish">{s.phase}</div>
                <div className="mt-3 font-mono text-sm">{s.date}</div>
                <div className="mt-3 text-ink-soft text-sm leading-relaxed">{s.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS — visual cards */}
      <section className="cinematic scanlines">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">
            Awards · 12 categories
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2 text-white">
            可以拿走的奖。
          </h2>
          <p className="mt-4 text-white/65 max-w-2xl">
            所有奖项按短片类与长片类分别评选，由 SVAIFF 国际评委团评定。
          </p>
          <div className="mt-12 grid md:grid-cols-3 gap-3">
            {SVAIFF.awards.map((a, i) => (
              <div
                key={a}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 flex items-center gap-4 hover:border-gold/40 transition-colors"
              >
                <div className="text-gold/80">
                  <Laurel side="left" />
                </div>
                <div>
                  <div className="text-xs text-white/45 font-mono">
                    #{String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-base text-white">{a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT RULES */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-16">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
              Submission rules
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              内容标准。
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              这是一个聚焦于 AI 创作的国际电影节。作品须为 AI 全生成或 AI 深度参与创作。
            </p>
          </div>
          <div className="space-y-8">
            <Block title="AI 使用要求">
              <ul className="space-y-2 text-ink-soft">
                {SVAIFF.contentRules.aiUse.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span className="text-accent">—</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="题材">
              <p className="text-ink-soft">{SVAIFF.contentRules.genres}</p>
            </Block>
            <Block title="语言">
              <p className="text-ink-soft">{SVAIFF.contentRules.language}</p>
            </Block>
          </div>
        </div>
      </section>

      {/* TECH SPECS + MATERIALS */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-12">
          <Block title="技术规格">
            <ul className="space-y-2 text-ink-soft">
              {SVAIFF.techSpecs.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="text-accent">—</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="附加材料">
            <ul className="space-y-2 text-ink-soft">
              {SVAIFF.submissionMaterials.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="text-accent">—</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </section>

      {/* JUDGING + AWARDS WEIGHTS */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-12">
          <Block title="评审标准（综合评分制）">
            <div className="space-y-3">
              {SVAIFF.judgingCriteria.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink">{c.name}</span>
                    <span className="font-mono text-ink-muted">{c.weight}%</span>
                  </div>
                  <div className="mt-1 h-1 bg-line rounded">
                    <div
                      className="h-1 bg-ink rounded"
                      style={{ width: `${c.weight * 2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Block>
          <Block title="纽约赛区的优势">
            <ul className="space-y-3 text-ink-soft text-sm leading-relaxed">
              <li className="flex gap-3"><span className="text-accent">01</span><span>5/30 现场授奖与获奖短片片段映演 —— 直接面对 NYC AI 创业 / 投资 / 媒体生态。</span></li>
              <li className="flex gap-3"><span className="text-accent">02</span><span>纽约赛区作品优先进入 SVAIFF 总赛区评审推荐池。</span></li>
              <li className="flex gap-3"><span className="text-accent">03</span><span>媒体发稿矩阵（400–450 家）与社群联合推荐，加速曝光。</span></li>
              <li className="flex gap-3"><span className="text-accent">04</span><span>与 NYC AI Tech Week 全周生态联动 —— 作品随活动手册触达整周观众。</span></li>
            </ul>
          </Block>
        </div>
      </section>

      {/* INTENT CAPTURE */}
      <section id="intent" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-16">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">
              Recommend my submission to NYC
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              想从纽约站投稿？
              <br />
              先在这里登记。
            </h2>
            <p className="mt-6 text-white/75 max-w-md leading-relaxed">
              SVAIFF 是全球分赛区机制 —— 直接到官网投稿，作品可能被分配到其他城市。
              在我们这里登记后再投，你的作品会优先进入纽约赛区，并获得 NYC 站现场授奖、媒体曝光等机会。
            </p>
          </div>
          <div className="self-center w-full">
            <RegisterForm
              source="film_festival_intent"
              page="/film-festival"
              cta="登记纽约赛区意向"
              successText="✓ 已登记纽约赛区意向。我们会在投稿期开放前主动联系你。"
              showName
              variant="dark"
            />
            <Link
              href="/go/svaiff_submit"
              className="mt-6 inline-block text-white/70 underline underline-offset-4 hover:text-white text-sm"
            >
              已经准备好投稿，直接前往 SVAIFF 报名 →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-ink-muted">{title}</div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Laurel({ side }: { side: "left" | "right" }) {
  // CSS-rendered laurel wreath using two svg paths.
  const flip = side === "right" ? "scale-x-[-1]" : "";
  return (
    <svg
      width="22"
      height="28"
      viewBox="0 0 22 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={flip}
    >
      <path d="M11 26 C 5 22, 3 14, 5 4" />
      <path d="M5 7 C 7 8, 9 9, 10 11" />
      <path d="M5 11 C 7 12, 9 13, 10 15" />
      <path d="M6 15 C 8 16, 9 17, 10 19" />
      <path d="M7 19 C 8 20, 9 21, 10 22" />
    </svg>
  );
}
