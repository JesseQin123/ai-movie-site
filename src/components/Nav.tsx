import Link from "next/link";
import { SITE } from "@/lib/site-config";

const links = [
  { href: "/", label: "5月30日活动" },
  { href: "/film-festival", label: "AI 电影节" },
  { href: "/guide", label: "Tech Week 攻略" },
  { href: "/sponsors", label: "成为赞助商" }
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tightish text-lg">
          {SITE.brandShort}<span className="text-accent">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-ink-soft">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#join"
          className="text-sm bg-ink text-paper px-4 py-2 rounded-full hover:opacity-90"
        >
          领取攻略
        </Link>
      </div>
    </header>
  );
}
