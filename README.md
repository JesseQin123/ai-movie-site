# Pre-AI Tech Week NYC — 站点

> 5/30 活动的官方落地站。三大板块：5/30 活动主页 / AI 电影节纽约站 / NYC AI Tech Week 攻略。
> 核心目标：把流量"留住"——所有访问、注册、跳转 SVAIFF 的行为都进我们后台。

## 技术栈

- **Next.js 14** App Router + TypeScript
- **Tailwind CSS**（极简白底大字风格）
- **Supabase**（Postgres 存数据，可选 Auth/Storage）
- **Vercel**（一键部署）

---

## 一、本地跑起来

```bash
cd site
npm install
cp .env.example .env.local
# 编辑 .env.local，填上 Supabase URL / Keys / 后台密码
npm run dev
```

打开 http://localhost:3000

---

## 二、Supabase 配置

1. 去 [supabase.com](https://supabase.com) 新建一个 Project
2. 进 Project → SQL Editor → 把 [`supabase/schema.sql`](./supabase/schema.sql) 整个粘进去 → Run
3. Project Settings → API：
   - **Project URL** → 填 `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → 填 `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → 填 `SUPABASE_SERVICE_ROLE_KEY`（注意这个有完整写权限，**不要**提交到 git，**不要**用在 client 端）

### 已购票邮箱白名单

要让"已购票嘉宾入口"通过，得先把邮箱加到 `ticket_whitelist` 表：

```sql
insert into ticket_whitelist (email, note) values
  ('vip1@example.com', 'Eventbrite 同步'),
  ('vip2@example.com', '个人邀请');
```

后续如果接 Eventbrite/Lu.ma webhook，可以自动同步。

---

## 三、Vercel 部署

1. 把 `site/` 目录推到 GitHub
2. Vercel → Import Project → 选这个 repo
3. **Root Directory** 设为 `site`
4. Environment Variables：把 `.env.example` 里那 5 个变量都配上
5. Deploy

部署完后，把 Vercel 给的域名（比如 `xxx.vercel.app`）记下，
再去 Vercel → Domains 接入你正式买的域名（等 Jesse 定下网站名后）。

---

## 四、域名定下后要改的地方

只有 1 个文件：[`src/lib/site-config.ts`](./src/lib/site-config.ts)

```ts
export const SITE = {
  brandShort: "你的品牌简称",
  brandFull: "你的品牌全名",
  tagline: "...",
  // ...
};
```

外加 Vercel 的 `NEXT_PUBLIC_SITE_URL` 环境变量改成正式域名。

---

## 五、内容修改

- **5/30 活动**（议程、亮点、赞助）：[`src/content/event.ts`](./src/content/event.ts)
- **SVAIFF 内容**（日程、规则、奖项）：[`src/content/svaiff.ts`](./src/content/svaiff.ts)
- **攻略页板块**：直接改 [`src/app/guide/page.tsx`](./src/app/guide/page.tsx) 里的 `SECTIONS` 数组
- **跳转目标**（SVAIFF 报名 URL）：[`src/lib/site-config.ts`](./src/lib/site-config.ts) 的 `outbound`

---

## 六、数据后台

- **轻量后台**：访问 `/admin`，用 `ADMIN_PASSWORD` 登录
  - 看注册数 / 跳转数 / 最近名单
  - 一键导出 CSV
- **深度查询**：直接进 Supabase Dashboard → Table Editor 或 SQL Editor

会议里说的"我们要把它给戏风化（数据要可视化）"—— 这个后台已经满足了，
后续要做更深的 BI（按 UTM 渠道、按时段转化漏斗），可以接 Metabase / Retool / 直接 Supabase 视图。

---

## 七、跳转通道（关键）

`/go/svaiff_official` → 跳到 SVAIFF 官网
`/go/svaiff_submit` → 跳到 SVAIFF 报名页

每次有人点这两个链接，都会在 `outbound_clicks` 表里写一条记录，绑定到 visitor_id（也可能绑定到 email，如果该 visitor 之前登记过）。

会议里强调的"他通过我们的链接出去，跟我们就有关系"——就是靠这个实现。

---

## 八、目录结构

```
site/
├── package.json
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.ts
├── .env.example
├── README.md
├── supabase/schema.sql       ← Postgres schema
└── src/
    ├── app/
    │   ├── layout.tsx        ← 全局 layout
    │   ├── page.tsx          ← 首页（5/30 活动）
    │   ├── film-festival/    ← AI 电影节页
    │   ├── guide/            ← Tech Week 攻略页
    │   ├── go/[key]/         ← 出站跳转 + 追踪
    │   ├── api/              ← register / track API
    │   └── admin/            ← 后台 + 登录 + CSV 导出
    ├── components/           ← Nav / Footer / 表单 / AutoTrack
    ├── content/              ← 活动 + SVAIFF 静态内容
    ├── lib/                  ← supabase client / visitor cookie / site-config
    └── middleware.ts         ← visitor cookie + admin 鉴权
```
