// Persona definitions used by the Tech Week guide.
// Each persona has a label, a short pitch, and a predicate over TechWeekEvent.
//
// Predicates are intentionally simple — pattern matches over topics, formats,
// inviteOnly, name. Curation is done by the server-side picker (see lib/persona-picks.ts).

import type { TechWeekEvent } from "./techweek-events";

export type Persona = {
  key: string;
  emoji: string;
  label: string;
  pitch: string;
  longPitch: string;
  match: (e: TechWeekEvent) => boolean;
};

const has = (arr: string[], substr: string) =>
  arr.some((x) => x.toLowerCase().includes(substr.toLowerCase()));

export const PERSONAS: Persona[] = [
  {
    key: "founder",
    emoji: "🚀",
    label: "我是创业者 Founder",
    pitch: "找融资 / VC / 同路 founder",
    longPitch:
      "fundraising 专场 + Founder networking。优先公开活动；闭门高质量场会标记 Invite-only。",
    match: (e) =>
      !e.inviteOnly &&
      (has(e.topics, "Founder fundraising") ||
        has(e.formats, "fundraising_vc") ||
        has(e.formats, "community_networking"))
  },
  {
    key: "investor",
    emoji: "💼",
    label: "我是投资人 VC",
    pitch: "Demo Day · LP/GP · Office Hours",
    longPitch:
      "Demo days、Sponsor showcase 与 GP/LP 闭门交流。Invite-only 场次也算高价值 deal flow。",
    match: (e) =>
      has(e.formats, "fundraising_vc") ||
      has(e.formats, "product_demo_showcase") ||
      has(e.topics, "Founder fundraising")
  },
  {
    key: "builder",
    emoji: "🛠️",
    label: "我是开发者 Builder",
    pitch: "AI infra / devtools / 技术 workshop",
    longPitch:
      "Technical talks、AI infra、agent / devtools workshops。直接动手或听 hands-on 经验。",
    match: (e) =>
      !e.inviteOnly &&
      (has(e.formats, "technical_talk_workshop") ||
        has(e.topics, "AI infra") ||
        has(e.topics, "AI / Agents / GenAI"))
  },
  {
    key: "creator",
    emoji: "🎬",
    label: "我是创作者 Creator",
    pitch: "AI 影像 / 创作者经济 / 媒体",
    longPitch:
      "Consumer / creative / media 主题，AI 影像与创作者经济专场。配合 SVAIFF 纽约站特别合适。",
    match: (e) =>
      !e.inviteOnly &&
      (has(e.topics, "Consumer / creative / media") ||
        has(e.topics, "GTM / marketing / creator"))
  },
  {
    key: "student",
    emoji: "🎓",
    label: "我是学生",
    pitch: "免费 networking · 学习场次",
    longPitch:
      "全部公开活动（非 invite-only），偏 community networking、wellness/social、入门 talks。低门槛切入。",
    match: (e) =>
      !e.inviteOnly &&
      (has(e.formats, "community_networking") ||
        has(e.formats, "wellness_social"))
  },
  {
    key: "health",
    emoji: "🧬",
    label: "Health / Bio",
    pitch: "健康 / 生物 / 医疗 AI",
    longPitch:
      "Health / bio / wellness 主题。AI 在医疗、长寿、运动表现等垂直方向的应用。",
    match: (e) => has(e.topics, "Health / bio / wellness")
  },
  {
    key: "climate",
    emoji: "🌍",
    label: "Climate / Hardware",
    pitch: "气候 / 硬件 / Deeptech",
    longPitch:
      "Climate / deeptech / hardware 主题。气候技术、硬件创业、机器人、能源等方向。",
    match: (e) => has(e.topics, "Climate / deeptech / hardware")
  }
];
