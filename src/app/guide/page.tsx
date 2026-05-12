import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { Marquee } from "@/components/Marquee";

export const metadata = {
  title: "NYC AI Tech Week 攻略",
  description:
    "整周高质量 AI 活动手册：核心专场、Networking 节奏、投资人雷达、SVAIFF 投稿建议。"
};

const SECTIONS = [
  {
    n: "01",
    title: "整周地图",
    body:
      "NYC AI Tech Week 持续一周，全市分布几百场活动 —— 我们手工筛选出值得去的核心专场，按主题（Founder Networking / Investor Office Hours / Demo Day / AI Art / 创作者经济）整理好动线。"
  },
  {
    n: "02",
    title: "如何 Networking 高效不踩雷",
    body:
      "在 AI Week 这种密度下，连续 8 小时硬聊只会消耗你。我们整理了一份 Founder 视角的 Networking 节奏建议：什么时候去、提什么问题、用什么开场白、什么场合留联系方式。"
  },
  {
    n: "03",
    title: "SVAIFF 投稿建议",
    body:
      "AI 影像创作者必看 —— 从作品类型选择、AI 工具披露写法、技术规格交付，到如何借助 NYC 站资源获得首批曝光与放映机会。"
  },
  {
    n: "04",
    title: "投资人在看什么",
    body:
      "整理了 NYC AI Tech Week 期间出席的活跃 VC 与他们的关注方向（Agent / 创作者工具 / Vertical AI / Infra），方便你按目标找人。"
  },
  {
    n: "05",
    title: "Pre-AI Tech Week NYC 现场指南",
    body:
      "5/30 当天的快速参考：到场动线、签到地点、Panel 排期、闭门 VIP 入场方式、附近餐饮、Uber/Subway 路线 —— 让你不浪费现场每一分钟。"
  }
];

const TIMELINE = [
  { when: "活动前 5–7 天", what: "整周完整版攻略首发：场地、嘉宾、时间表" },
  { when: "活动当周每天", what: "实时更新：场地变动 / 嘉宾追加 / 当晚高密度活动" },
  { when: "5/30 当天 12:00", what: "现场签到二维码与场地动线推送" },
  { when: "活动结束后", what: "回顾、后续活动预告、SVAIFF 纽约赛区进展" }
];

const MARQUEE = [
  "NYC AI TECH WEEK · 2026",
  "FOUNDERS · INVESTORS · CREATORS",
  "WEEK MAP · NETWORKING · DEMO DAY",
  "SVAIFF NYC EDITION",
  "RECEIVE THE GUIDE BY EMAIL"
];

export default function GuidePage() {
  return (
    <>
      <AutoTrack page="/guide" />

      {/* HERO */}
      <section className="cinematic">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-20">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">
            NYC AI Tech Week 2026 · 攻略
          </div>
          <h1 className="text-5xl md:text-[104px] font-semibold tracking-tighter2 leading-[0.96] text-white">
            一周里
            <br />
            <span className="text-gold">看什么、见谁、去哪。</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-white/75 max-w-3xl leading-relaxed">
            我们替你筛过整周的活动，挑出最值得参加的专场、最值得认识的人，
            给你一条高密度但不混乱的路线。
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="#unlock"
              className="bg-gold text-ink px-7 py-3.5 rounded-full text-base font-medium hover:opacity-90"
            >
              留邮箱发我攻略
            </Link>
            <Link
              href="/film-festival"
              className="border border-white/25 text-white px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              AI 电影节投稿 →
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <Marquee items={MARQUEE} />
        </div>
      </section>

      {/* HIGHLIGHT REEL */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Highlight reel
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter2 mb-10">
            往届现场。
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <VideoPoster
              title="AI 电影节 · 英文版精选"
              note="Jesse 之前剪的英文版"
              hue="from-[#1a0c0c] via-[#2a0d10] to-[#080808]"
            />
            <VideoPoster
              title="纽约站 · 现场氛围"
              note="过去 10 场 AI / 创作者活动剪辑"
              hue="from-[#0c0c1a] via-[#0d172a] to-[#080808]"
            />
          </div>
          <div className="mt-6 text-sm text-ink-muted">
            * 视频素材占位中，等 Jesse 发过来后替换。
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            What&apos;s inside
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
            攻略里都有什么。
          </h2>
          <div className="mt-14 grid md:grid-cols-2 gap-x-12 gap-y-12">
            {SECTIONS.map((s) => (
              <div key={s.n} className="flex gap-6">
                <div className="text-3xl font-semibold text-accent w-12 shrink-0">{s.n}</div>
                <div>
                  <h3 className="text-xl font-medium">{s.title}</h3>
                  <p className="mt-3 text-ink-soft leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY TIMELINE */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Delivery
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter2 mb-10">
            什么时候发到你邮箱。
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {TIMELINE.map((t, i) => (
              <div key={t.when} className="border-t border-ink pt-5">
                <div className="text-xs text-ink-muted font-mono">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 text-base font-medium">{t.when}</div>
                <div className="mt-2 text-sm text-ink-soft leading-relaxed">{t.what}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNLOCK */}
      <section id="unlock" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-16">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">
              Unlock the guide
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              留个邮箱
              <br />
              我们发给你。
            </h2>
            <p className="mt-6 text-white/75 max-w-md leading-relaxed">
              完整版攻略仅通过邮件发放。我们会在 NYC AI Tech Week 开始前的 5–7 天、当周每天，
              和活动结束后各更新一次（场地变动 / 嘉宾追加 / 后续活动预告）。
            </p>
          </div>
          <div className="self-center w-full">
            <RegisterForm
              source="guide_unlock"
              page="/guide"
              cta="发我攻略"
              successText="✓ 已订阅。攻略将分批发送到你邮箱。"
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

function VideoPoster({
  title,
  note,
  hue
}: {
  title: string;
  note: string;
  hue: string;
}) {
  return (
    <div
      className={`aspect-video rounded-2xl bg-gradient-to-br ${hue} flex items-center justify-center relative overflow-hidden border border-line`}
    >
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")"
      }} />
      <div className="relative flex flex-col items-center gap-3 text-white/85">
        <div className="w-16 h-16 rounded-full bg-white text-ink flex items-center justify-center shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <div className="text-base font-medium">{title}</div>
        <div className="text-xs text-white/65">{note}</div>
      </div>
      <div className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.25em] text-white/40 font-mono">
        Coming soon
      </div>
    </div>
  );
}
