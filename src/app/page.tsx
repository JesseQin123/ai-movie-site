import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { Marquee } from "@/components/Marquee";
import { Countdown } from "@/components/Countdown";
import { SponsorTiers } from "@/components/SponsorTiers";
import { SponsorLogoGrid } from "@/components/SponsorLogoGrid";
import { EVENT } from "@/content/event";
import { SITE } from "@/lib/site-config";

const MARQUEE_ITEMS = [
  "PRE-AI TECH WEEK NYC",
  "SVAIFF · NEW YORK EDITION",
  "FOUNDERS · INVESTORS · CREATORS",
  "AI × FILM × FUTURE",
  "MAY 30 · 2026",
  "MANHATTAN ELITE CLUB",
  "SOLO UNICORN CLUB"
];

export default function HomePage() {
  return (
    <>
      <AutoTrack page="/" />

      {/* HERO — cinematic */}
      <section className="cinematic">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-24">
          <div className="flex items-center gap-3 mb-8">
            <span className="inline-block w-2 h-2 rounded-full bg-gold animate-glow" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-white/65">
              {EVENT.date} · {EVENT.time} · NYC
            </span>
          </div>
          <h1 className="text-6xl md:text-[112px] font-semibold tracking-tighter2 leading-[0.95] text-white">
            Pre-AI Tech<br />
            Week <span className="text-gold">NYC.</span>
          </h1>
          <p className="mt-10 text-xl md:text-2xl text-white/75 max-w-3xl leading-relaxed">
            纽约 AI 科技周暨硅谷 AI 电影节纽约站新闻发布会。
            <br className="hidden md:inline" />
            在 NYC AI Tech Week 正式开幕前，提前进入核心生态圈。
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="#join"
              className="bg-white text-ink px-7 py-3.5 rounded-full text-base font-medium hover:opacity-90"
            >
              领取 Tech Week 攻略
            </Link>
            <Link
              href="#agenda"
              className="border border-white/25 text-white px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              查看活动议程
            </Link>
            <Link
              href="/film-festival"
              className="border border-white/25 text-white px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              AI 电影节纽约站 →
            </Link>
          </div>

          <div className="mt-16 grid md:grid-cols-[1fr_auto] gap-10 items-end">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-white/55 mb-3">
                距活动开幕还有
              </div>
              <Countdown />
            </div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-white/55 md:text-right">
              授权方 / SVAIFF · 主办方 / MEC × Solo Unicorn Club
            </div>
          </div>
        </div>

        {/* marquee strip at the bottom of the hero */}
        <div className="border-t border-white/10 py-5">
          <Marquee items={MARQUEE_ITEMS} />
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <Fact label="时间" value={EVENT.date} sub={EVENT.time} />
          <Fact label="地点" value="NYC" sub={EVENT.location} />
          <Fact label="规模" value={EVENT.scale} sub="精选嘉宾名额" />
          <Fact label="授权" value="SVAIFF" sub="纽约站独家" />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Why this matters
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2 max-w-3xl">
            五个核心亮点。
          </h2>
          <div className="mt-14 grid md:grid-cols-2 gap-x-12 gap-y-12">
            {EVENT.highlights.map((h, i) => (
              <div key={h.title} className="flex gap-6">
                <div className="text-3xl font-semibold text-accent w-10 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-xl font-medium">{h.title}</h3>
                  <p className="mt-3 text-ink-soft leading-relaxed">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGENDA */}
      <section id="agenda" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Agenda · 5/30
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
            一天的节奏。
          </h2>
          <div className="mt-14 divide-y divide-line border-t border-line">
            {EVENT.agenda.map((row) => (
              <div key={row.time} className="grid md:grid-cols-[180px_1fr] gap-6 py-6">
                <div className="text-sm font-mono text-ink-muted pt-1">{row.time}</div>
                <div>
                  <div className="text-lg font-medium">{row.title}</div>
                  <div className="mt-1 text-ink-soft leading-relaxed">{row.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPONSORS — 5 tiers + logo grid (招商中) + inquiry CTA */}
      <section id="sponsors" className="cinematic scanlines">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">
                Sponsorship · 5 tiers
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2 text-white">
                成为这场发布会的<br />合作伙伴。
              </h2>
              <p className="mt-6 text-white/70 max-w-xl leading-relaxed">
                从冠名到展位，五档对应不同 ROI 与曝光深度。
                所有赞助方品牌将进入 NYC AI Tech Week 全周生态联动与 400–450 家美国主流媒体发稿矩阵。
              </p>
            </div>
            <Link
              href="/sponsors"
              className="bg-gold text-ink px-6 py-3 rounded-full text-sm font-medium hover:opacity-90"
            >
              查看完整赞助方案 →
            </Link>
          </div>

          <div className="mt-12">
            <SponsorTiers compact />
          </div>

          <div className="mt-16">
            <div className="text-[11px] uppercase tracking-[0.3em] text-white/55 mb-5">
              本次合作品牌（持续招商中）
            </div>
            <SponsorLogoGrid />
            <div className="mt-6 text-sm text-white/55">
              * 你的 Logo 将在线上线下物料、官网、媒体发稿及 Panel 现场出现 ——
              <Link href="/sponsors" className="ml-1 underline underline-offset-4 hover:text-white">
                立即洽谈
              </Link>
              。
            </div>
          </div>
        </div>
      </section>

      {/* WHO */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-12">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
              Who&apos;s in the room
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              这里的人。
            </h2>
          </div>
          <ul className="space-y-3 text-lg text-ink-soft">
            {EVENT.audience.map((a) => (
              <li key={a} className="flex gap-3">
                <span className="text-accent">—</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* JOIN — guide unlock + ticket whitelist */}
      <section id="join" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-16">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">
              Get the guide
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              领取 NYC AI Tech Week 攻略。
            </h2>
            <p className="mt-6 text-white/75 max-w-md leading-relaxed">
              留下邮箱，我们会把整周高质量活动名单、Networking 建议、SVAIFF 纽约站日程一起发给你。
            </p>
            <RegisterForm
              source="guide_unlock"
              page="/"
              cta="领取攻略"
              successText="✓ 攻略已锁定。我们会用这个邮箱发给你。"
              variant="dark"
            />
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">
              Already got a ticket?
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              已购票嘉宾入口。
            </h2>
            <p className="mt-6 text-white/75 max-w-md leading-relaxed">
              用购票时填写的邮箱完成确认，即可解锁场地详情、嘉宾名单、闭门 VIP 信息。
            </p>
            <div className="mt-6">
              <RegisterForm
                source="ticket_whitelist"
                page="/"
                cta="确认进入"
                successText="✓ 已确认。场地详情将在活动前 48 小时发到你邮箱。"
                showName
                variant="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
            Organizers & Partners
          </div>
          <div className="mt-6 grid md:grid-cols-3 gap-8 text-ink-soft">
            <div>
              <div className="text-xs text-ink-muted uppercase tracking-widest">主办</div>
              <div className="mt-2 text-lg text-ink">{SITE.organizers.join(" × ")}</div>
            </div>
            <div>
              <div className="text-xs text-ink-muted uppercase tracking-widest">授权</div>
              <div className="mt-2 text-lg text-ink">{SITE.authorizedBy}</div>
            </div>
            <div>
              <div className="text-xs text-ink-muted uppercase tracking-widest">营销支持</div>
              <div className="mt-2 text-lg text-ink">{SITE.marketingPartner}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Fact({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-ink-muted">{label}</div>
      <div className="mt-2 text-2xl font-medium tracking-tightish">{value}</div>
      <div className="mt-1 text-sm text-ink-muted">{sub}</div>
    </div>
  );
}
