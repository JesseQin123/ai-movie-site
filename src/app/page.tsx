import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { EVENT } from "@/content/event";
import { SITE } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <AutoTrack page="/" />

      {/* HERO */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pt-24 pb-20">
          <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-6">
            {EVENT.date}　·　{EVENT.time}　·　NYC
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter2 leading-[1.05]">
            Pre-AI Tech Week
            <br />
            <span className="text-accent">NYC.</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-ink-soft max-w-3xl leading-relaxed">
            纽约 AI 科技周暨硅谷 AI 电影节纽约站新闻发布会。
            <br className="hidden md:inline" />
            在 NYC AI Tech Week 正式开幕前，提前进入核心生态圈。
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="#join"
              className="bg-ink text-paper px-6 py-3 rounded-full text-base font-medium hover:opacity-90"
            >
              领取 Tech Week 攻略
            </Link>
            <Link
              href="#agenda"
              className="border border-line bg-white px-6 py-3 rounded-full text-base hover:border-ink"
            >
              查看活动议程
            </Link>
            <Link
              href="/film-festival"
              className="border border-line bg-white px-6 py-3 rounded-full text-base hover:border-ink"
            >
              AI 电影节纽约站 →
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-b border-line">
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

      {/* WHO */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-12">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
              Who's in the room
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
