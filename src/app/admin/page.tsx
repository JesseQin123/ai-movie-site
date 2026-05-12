import Link from "next/link";
import { getServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

async function getData() {
  const supa = getServerSupabase();
  const since24h = new Date(Date.now() - 24 * 3600 * 1000).toISOString();

  const [regAll, reg24h, recent, outAll, outRecent, visitors] = await Promise.all([
    supa.from("registrations").select("*", { count: "exact", head: true }),
    supa
      .from("registrations")
      .select("*", { count: "exact", head: true })
      .gte("created_at", since24h),
    supa.from("registrations").select("*").order("created_at", { ascending: false }).limit(50),
    supa.from("outbound_clicks").select("*", { count: "exact", head: true }),
    supa.from("outbound_clicks").select("*").order("created_at", { ascending: false }).limit(20),
    supa.from("visit_events").select("visitor_id", { count: "exact", head: true })
  ]);

  return {
    totalReg: regAll.count ?? 0,
    total24h: reg24h.count ?? 0,
    outboundCount: outAll.count ?? 0,
    visitors: visitors.count ?? 0,
    recent: recent.data ?? [],
    outboundRecent: outRecent.data ?? []
  };
}

export default async function AdminDashboard() {
  const data = await getData();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tighter2">后台数据</h1>
        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/admin/api/export?type=registrations"
            className="border border-line px-4 py-2 rounded-full hover:border-ink"
          >
            导出注册 CSV
          </Link>
          <Link
            href="/admin/api/export?type=outbound"
            className="border border-line px-4 py-2 rounded-full hover:border-ink"
          >
            导出跳转 CSV
          </Link>
        </div>
      </div>

      {/* 概览卡片 */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card label="总注册" value={data.totalReg} />
        <Card label="近 24h 注册" value={data.total24h} />
        <Card label="跳转 SVAIFF 次数" value={data.outboundCount} />
        <Card label="独立访客（事件）" value={data.visitors} sub="按 visitor_id 计数" />
      </div>

      {/* 最近注册 */}
      <section className="mt-12">
        <h2 className="text-xl font-medium">最近 50 条注册</h2>
        <div className="mt-4 overflow-x-auto border border-line rounded-2xl">
          <table className="w-full text-sm">
            <thead className="text-left text-ink-muted bg-ink/[0.02]">
              <tr>
                <Th>时间</Th>
                <Th>邮箱</Th>
                <Th>姓名</Th>
                <Th>来源</Th>
                <Th>页面</Th>
              </tr>
            </thead>
            <tbody>
              {data.recent.map((r: any) => (
                <tr key={r.id} className="border-t border-line">
                  <Td className="font-mono text-xs text-ink-muted">
                    {new Date(r.created_at).toLocaleString("zh-CN", { hour12: false })}
                  </Td>
                  <Td className="font-medium">{r.email}</Td>
                  <Td>{r.name || "—"}</Td>
                  <Td>
                    <span className="inline-block text-xs bg-ink/[0.06] px-2 py-1 rounded-full">
                      {r.source}
                    </span>
                  </Td>
                  <Td className="text-ink-muted">{r.page}</Td>
                </tr>
              ))}
              {data.recent.length === 0 && (
                <tr><Td colSpan={5} className="text-center text-ink-muted py-12">还没有注册</Td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 最近跳转 */}
      <section className="mt-12">
        <h2 className="text-xl font-medium">最近 20 次出站跳转</h2>
        <div className="mt-4 overflow-x-auto border border-line rounded-2xl">
          <table className="w-full text-sm">
            <thead className="text-left text-ink-muted bg-ink/[0.02]">
              <tr>
                <Th>时间</Th>
                <Th>访客</Th>
                <Th>目标</Th>
                <Th>URL</Th>
              </tr>
            </thead>
            <tbody>
              {data.outboundRecent.map((r: any) => (
                <tr key={r.id} className="border-t border-line">
                  <Td className="font-mono text-xs text-ink-muted">
                    {new Date(r.created_at).toLocaleString("zh-CN", { hour12: false })}
                  </Td>
                  <Td className="font-mono text-xs">{r.visitor_id?.slice(0, 8) || "—"}</Td>
                  <Td><span className="text-xs bg-ink/[0.06] px-2 py-1 rounded-full">{r.destination}</span></Td>
                  <Td className="text-ink-muted text-xs truncate max-w-md">{r.url}</Td>
                </tr>
              ))}
              {data.outboundRecent.length === 0 && (
                <tr><Td colSpan={4} className="text-center text-ink-muted py-12">还没有跳转</Td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-12 text-xs text-ink-muted">
        想做更复杂的查询？直接进 Supabase Studio → Table Editor / SQL Editor，全表数据都在那里。
      </p>
    </div>
  );
}

function Card({ label, value, sub }: { label: string; value: number; sub?: string }) {
  return (
    <div className="border border-line rounded-2xl p-5">
      <div className="text-xs uppercase tracking-widest text-ink-muted">{label}</div>
      <div className="mt-2 text-3xl font-semibold tracking-tightish">{value.toLocaleString()}</div>
      {sub && <div className="mt-1 text-xs text-ink-muted">{sub}</div>}
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-3 font-medium text-xs uppercase tracking-widest">{children}</th>;
}

function Td({
  children,
  className = "",
  colSpan
}: {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
}) {
  return (
    <td colSpan={colSpan} className={`px-4 py-3 align-top ${className}`}>
      {children}
    </td>
  );
}
