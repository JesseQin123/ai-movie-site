import { SITE } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-line mt-24 py-10 text-sm text-ink-muted">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="text-ink font-medium">{SITE.brandFull}</div>
          <div className="mt-1">{SITE.tagline}</div>
        </div>
        <div className="flex flex-col md:items-end gap-1">
          <div>主办：{SITE.organizers.join(" × ")}</div>
          <div>授权：{SITE.authorizedBy}</div>
          <div>营销：{SITE.marketingPartner}</div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 mt-6 text-xs text-ink-muted">
        © {new Date().getFullYear()} {SITE.brandFull}. All rights reserved.
      </div>
    </footer>
  );
}
