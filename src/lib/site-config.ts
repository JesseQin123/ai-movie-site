// ============================================================================
// 站点级配置（域名定下来后改这里就行）
// ============================================================================

export const SITE = {
  // ⚠️ 占位名 — 等 Jesse 定了正式品牌名换这两行
  brandShort: "Pre-AI Tech Week",
  brandFull: "Pre-AI Tech Week NYC",
  tagline: "纽约 AI 科技周 · 硅谷 AI 电影节纽约站新闻发布会",
  taglineEn: "The official pre-week kickoff to NYC AI Tech Week.",

  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // 联系方式（填你们正式的邮箱/微信）
  contact: {
    email: "hello@pre-aitechweek.example",
    wechat: "TBD"
  },

  // 主办与合作
  organizers: ["Manhattan Elite Club (MEC)", "Solo Unicorn Club"],
  authorizedBy: "Silicon Valley AI Film Festival (SVAIFF)",
  marketingPartner: "Attencity Marketing",

  // 外部链接（点击会走 /go/<key> 通道，被记录后再 302 出去）
  outbound: {
    svaiff_official: {
      label: "硅谷 AI 电影节官网",
      url: "https://svaiff.com"
    },
    svaiff_submit: {
      label: "前往 SVAIFF 报名投稿",
      url: "https://svaiff.com" // 实际投稿 URL 拿到后替换
    }
  } as const
};

export type OutboundKey = keyof typeof SITE.outbound;
