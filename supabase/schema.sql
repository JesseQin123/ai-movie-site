-- ============================================================================
-- Pre-AI Tech Week NYC — Supabase schema
-- 在 Supabase 项目中：SQL Editor → 粘贴并 Run
-- ============================================================================

-- 注册（领攻略 / 已购票邮箱白名单 / 报名活动）
create table if not exists registrations (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  name        text,
  source      text not null default 'guide_unlock',  -- guide_unlock | ticket_whitelist | event_signup | film_festival_intent
  page        text,                                   -- /, /film-festival, /guide
  visitor_id  text,                                   -- cookie 里的匿名访客 ID，便于关联
  meta        jsonb default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create unique index if not exists registrations_email_source_idx on registrations (lower(email), source);
create index if not exists registrations_created_at_idx on registrations (created_at desc);

-- 已购票邮箱白名单（手动维护或 ticket 系统同步进来）
create table if not exists ticket_whitelist (
  email      text primary key,
  note       text,
  added_at   timestamptz not null default now()
);

-- 访问事件（每个访客每页一条 + 自动登记）
create table if not exists visit_events (
  id          bigserial primary key,
  visitor_id  text not null,
  page        text not null,
  referrer    text,
  user_agent  text,
  utm         jsonb default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists visit_events_visitor_idx on visit_events (visitor_id);
create index if not exists visit_events_created_idx on visit_events (created_at desc);

-- 跳出去的点击（点 "前往报名 SVAIFF" 等出站链接）
create table if not exists outbound_clicks (
  id           bigserial primary key,
  visitor_id   text,
  email        text,
  destination  text not null,        -- e.g. svaiff_official, svaiff_submit
  url          text not null,
  created_at   timestamptz not null default now()
);
create index if not exists outbound_clicks_dest_idx on outbound_clicks (destination);
create index if not exists outbound_clicks_created_idx on outbound_clicks (created_at desc);

-- ----------------------------------------------------------------------------
-- 一些便捷视图（直接在 Supabase Studio 里查数据用）
-- ----------------------------------------------------------------------------

create or replace view v_summary as
select
  (select count(*) from registrations)                              as total_registrations,
  (select count(*) from registrations where created_at > now() - interval '24 hours') as last_24h_registrations,
  (select count(distinct visitor_id) from visit_events)             as unique_visitors,
  (select count(*) from outbound_clicks)                            as total_outbound,
  (select count(*) from outbound_clicks where created_at > now() - interval '24 hours') as last_24h_outbound;

-- ----------------------------------------------------------------------------
-- RLS：默认全部表都关掉公开读写；写入只通过 service_role key 走
-- (server 端用 SUPABASE_SERVICE_ROLE_KEY 绕过 RLS)
-- ----------------------------------------------------------------------------
alter table registrations    enable row level security;
alter table ticket_whitelist enable row level security;
alter table visit_events     enable row level security;
alter table outbound_clicks  enable row level security;
-- 不创建任何 policy = 默认匿名/anon 完全无权限。✅
