import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { SVAIFF } from "@/content/svaiff";

export const metadata = { title: "硅谷 AI 电影节 · 纽约站" };

export default function FilmFestivalPage() {
  return (
    <>
      <AutoTrack page="/film-festival" />

      {/* HERO */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pt-24 pb-20">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-6">
            {SVAIFF.nameEn} · NYC Edition
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter2 leading-[1.05]">
            硅谷 AI 电影节
            <br />
            <span className="text-accent">纽约站。</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-ink-soft max-w-3xl leading-relaxed">
            {SVAIFF.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/go/svaiff_submit"
              className="bg-ink text-paper px-6 py-3 rounded-full text-base font-medium hover:opacity-90"
            >
              前往报名投稿 →
            </Link>
            <Link
              href="#intent"
              className="border border-line bg-white px-6 py-3 rounded-full text-base hover:border-ink"
            >
              先留个邮箱（推荐）
            </Link>
            <Link
              href="/go/svaiff_official"
              className="border border-line bg-white px-6 py-3 rounded-full text-base hover:border-ink"
            >
              访问 SVAIFF 官网
            </Link>
          </div>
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

      {/* JUDGING + AWARDS */}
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
          <Block title="奖项设置（短片类 / 长片类分别评选）">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-ink-soft text-sm">
              {SVAIFF.awards.map((a) => (
                <div key={a}>· {a}</div>
              ))}
            </div>
          </Block>
        </div>
      </section>

      {/* INTENT CAPTURE — KEY GROWTH MECHANIC */}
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
