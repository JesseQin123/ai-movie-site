import Link from "next/link";
import { AutoTrack } from "@/components/AutoTrack";
import { RegisterForm } from "@/components/RegisterForm";
import { Marquee } from "@/components/Marquee";
import { SponsorLogoGrid } from "@/components/SponsorLogoGrid";
import { EVENT } from "@/content/event";

export const metadata = {
  title: "成为赞助商 · Sponsorship",
  description:
    "Pre-AI Tech Week NYC 5/30 赞助方案：冠名 / 钻石 / 金牌 / 银牌 / 展位，覆盖品牌曝光、Panel 席位、媒体发稿、闭门 VIP。"
};

const TIER_DETAILS = [
  {
    tier: "冠名 Title",
    price: "$15,000",
    color: "from-gold/40 to-gold/0 border-gold/40",
    headline: "活动唯一冠名 · 全周资源最大化",
    perks: [
      "活动名称冠名（如：[品牌] 呈献：Pre-AI Tech Week NYC）",
      "线上线下所有物料最高级别 Logo",
      "10 分钟独立主题演讲",
      "1 位高管参与核心 Panel Discussion",
      "核心区域 Premium Booth / 特装展位",
      "10 张活动门票 + 5 个 VIP 闭门席位",
      "400–450 家美国主流媒体发稿 + 1 篇垂类专稿",
      "1 次品牌或高管专访"
    ]
  },
  {
    tier: "钻石 Diamond",
    price: "$10,000",
    color: "from-white/20 to-white/0 border-white/30",
    headline: "高级品牌资源 · Panel 席位 + 双展位",
    perks: [
      "线上线下所有物料高级 Logo",
      "1 位高管参与核心 Panel + 专访",
      "2 个标准展示位 + 2 个易拉宝 / 品牌物料",
      "5 张活动门票 + 3 个 VIP 闭门席位",
      "官方新闻稿提及品牌名称及产品介绍",
      "400–450 家美国媒体发稿"
    ]
  },
  {
    tier: "金牌 Gold",
    price: "$5,000",
    color: "from-gold/25 to-gold/0 border-gold/25",
    headline: "5 分钟品牌分享 + 标准展位",
    perks: [
      "线上线下所有物料 Logo",
      "5 分钟品牌或产品分享",
      "1 个标准展示位 + 2 个品牌展示物料",
      "5 张活动门票 + 3 个 VIP 闭门席位",
      "官方新闻稿提及品牌名称",
      "400–450 家美国媒体发稿"
    ]
  },
  {
    tier: "银牌 Silver",
    price: "$2,000",
    color: "from-white/15 to-white/0 border-white/15",
    headline: "3 分钟品牌介绍 + 媒体发稿",
    perks: [
      "线上线下基础 Logo 展示",
      "3 分钟品牌介绍",
      "1 个标准展示位 + 1 个易拉宝",
      "3 张门票 + 2 张 VIP 闭门门票",
      "400–450 家美国媒体发稿"
    ]
  },
  {
    tier: "展位 Booth",
    price: "$1,000",
    color: "from-accent/20 to-accent/0 border-accent/30",
    headline: "标准展位 · AI Demo 与互动体验",
    perks: [
      "官方网站 / 活动页面 Logo 露出",
      "1 个标准展位（配桌椅 + 基础电源）",
      "AI 产品 Demo 与互动体验",
      "2 张活动门票"
    ]
  }
];

const MARQUEE = [
  "TITLE $15K",
  "DIAMOND $10K",
  "GOLD $5K",
  "SILVER $2K",
  "BOOTH $1K",
  "400–450 美国主流媒体发稿",
  "150 高质量 NYC 受众",
  "AI × Film × Investor"
];

export default function SponsorsPage() {
  return (
    <>
      <AutoTrack page="/sponsors" />

      {/* HERO */}
      <section className="cinematic">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-20">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">
            Sponsorship · Pre-AI Tech Week NYC
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter2 leading-[1.02] text-white">
            把你的品牌
            <br />
            放进<span className="text-gold">纽约 AI 周</span>。
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-white/75 max-w-3xl leading-relaxed">
            5 月 30 日，曼哈顿。150 位 Founder · Investor · Creator · 媒体到场。
            硅谷 AI 电影节纽约站独家发布会。Panel、Demo、走秀、闭门 VIP 一站式覆盖。
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="#inquiry"
              className="bg-gold text-ink px-7 py-3.5 rounded-full text-base font-medium hover:opacity-90"
            >
              立即洽谈合作
            </Link>
            <Link
              href="#tiers"
              className="border border-white/25 text-white px-7 py-3.5 rounded-full text-base hover:border-white"
            >
              查看五档赞助方案
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <Marquee items={MARQUEE} fast />
        </div>
      </section>

      {/* WHY SPONSOR — proof / stats strip */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <Stat n="150+" label="精选嘉宾名额" />
          <Stat n="400–450" label="美国主流媒体发稿矩阵" />
          <Stat n="10+" label="过去一年 NYC AI 活动积累" />
          <Stat n="5" label="档赞助 · 适配不同预算" />
        </div>
      </section>

      {/* TIER DETAILS */}
      <section id="tiers" className="cinematic scanlines">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">
            Tier breakdown
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2 text-white">
            五档完整权益。
          </h2>

          <div className="mt-14 space-y-5">
            {TIER_DETAILS.map((t) => (
              <div
                key={t.tier}
                className={`rounded-3xl border p-8 md:p-10 bg-gradient-to-br ${t.color} bg-white/[0.02]`}
              >
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.3em] text-white/55">
                      {t.tier.split(" ")[1] || t.tier}
                    </div>
                    <div className="mt-2 flex items-baseline gap-4">
                      <div className="text-4xl md:text-5xl font-semibold text-white tracking-tighter2">
                        {t.price}
                      </div>
                      <div className="text-white/65">{t.tier.split(" ")[0]}</div>
                    </div>
                    <div className="mt-3 text-white/80 text-lg">{t.headline}</div>
                  </div>
                  <Link
                    href="#inquiry"
                    className="bg-white text-ink px-5 py-2.5 rounded-full text-sm hover:opacity-90"
                  >
                    选这一档 →
                  </Link>
                </div>
                <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-2 text-white/75 text-sm">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="text-gold mt-1">—</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE THE LOGO SHOWS UP */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid md:grid-cols-[1fr_2fr] gap-12">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-ink-muted mb-3">
                Brand surface
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
                你的 Logo 出现的位置。
              </h2>
              <p className="mt-6 text-ink-soft leading-relaxed max-w-md">
                所有线上线下物料、签到背景板、活动手册、媒体发稿、Panel 现场、
                官网长期展示位 —— 5/30 当天到 NYC AI Tech Week 全周持续曝光。
              </p>
            </div>
            <div>
              <SponsorLogoGrid tone="light" />
            </div>
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-16">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">
              Sponsor inquiry
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter2">
              留下联系方式
              <br />
              我们 24 小时内对接。
            </h2>
            <p className="mt-6 text-white/75 max-w-md leading-relaxed">
              说明你的品牌方向与意向档位，我们会安排 Jesse / Lynn 直接对接，
              提供定制化方案、媒体配套与现场资源建议。
            </p>
            <ul className="mt-8 space-y-2 text-white/70 text-sm">
              <li>· 适用所有 5 档方案，可定制组合</li>
              <li>· 含闭门 VIP 投资人 / 行业专家席位</li>
              <li>· 同步 NYC AI Tech Week 全周联动</li>
            </ul>
          </div>
          <div className="self-center w-full">
            <RegisterForm
              source="event_signup"
              page="/sponsors"
              cta="预约赞助洽谈"
              successText="✓ 已收到。我们会在 24 小时内主动联系你的邮箱。"
              showName
              variant="dark"
            />
            <div className="mt-6 text-xs text-white/55">
              赞助类型说明：你也可以在表单后回复邮件附上品牌简介、意向档位与现场需求，
              我们会准备定制方案再回访。
            </div>
          </div>
        </div>
      </section>

      {/* FALLBACK SPONSORSHIP TEXT (parity with EVENT data) */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-6">
            完整方案速览
          </div>
          <div className="divide-y divide-line border-y border-line">
            {EVENT.sponsorship.map((s) => (
              <div
                key={s.tier}
                className="grid md:grid-cols-[180px_120px_1fr] gap-4 py-5 text-sm"
              >
                <div className="font-medium">{s.tier}</div>
                <div className="font-mono text-ink-muted">{s.price}</div>
                <div className="text-ink-soft">{s.perks}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="text-3xl md:text-4xl font-semibold tracking-tighter2">{n}</div>
      <div className="mt-1 text-sm text-ink-muted">{label}</div>
    </div>
  );
}
