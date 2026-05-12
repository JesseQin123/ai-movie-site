import Link from "next/link";
import { EVENT } from "@/content/event";

const tierAccents: Record<string, string> = {
  "冠名 Title": "from-gold/40 to-gold/0 border-gold/40",
  "钻石 Diamond": "from-white/30 to-white/0 border-white/30",
  "金牌 Gold": "from-gold/30 to-gold/0 border-gold/25",
  "银牌 Silver": "from-white/20 to-white/0 border-white/15",
  "展位 Booth": "from-accent/20 to-accent/0 border-accent/30"
};

export function SponsorTiers({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid md:grid-cols-5 gap-3 md:gap-4">
      {EVENT.sponsorship.map((s) => (
        <div
          key={s.tier}
          className={`relative rounded-2xl border bg-white/[0.03] p-5 overflow-hidden bg-gradient-to-b ${
            tierAccents[s.tier] || "from-white/10 to-white/0 border-white/10"
          }`}
        >
          <div className="text-[10px] uppercase tracking-[0.25em] text-white/55">
            {s.tier.split(" ")[1] || s.tier}
          </div>
          <div className="mt-2 text-2xl font-semibold text-white tracking-tightish">
            {s.price}
          </div>
          <div className="mt-1 text-sm text-white/70">{s.tier.split(" ")[0]}</div>
          {!compact && (
            <p className="mt-4 text-xs text-white/55 leading-relaxed line-clamp-5">
              {s.perks}
            </p>
          )}
        </div>
      ))}
      {compact && (
        <div className="md:col-span-5 mt-2">
          <Link
            href="/sponsors"
            className="text-sm text-white/70 hover:text-white underline underline-offset-4"
          >
            查看完整赞助权益与对应权益对比 →
          </Link>
        </div>
      )}
    </div>
  );
}
