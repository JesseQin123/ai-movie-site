// Placeholder logo grid — slots labelled by tier, awaiting real sponsor brands.
// Designed to read as "this is where your logo goes" rather than empty space.

const slots = [
  { tier: "TITLE", note: "招商中" },
  { tier: "DIAMOND", note: "招商中" },
  { tier: "DIAMOND", note: "招商中" },
  { tier: "GOLD", note: "招商中" },
  { tier: "GOLD", note: "招商中" },
  { tier: "GOLD", note: "招商中" },
  { tier: "SILVER", note: "招商中" },
  { tier: "SILVER", note: "招商中" },
  { tier: "BOOTH", note: "招商中" },
  { tier: "BOOTH", note: "招商中" },
  { tier: "BOOTH", note: "招商中" },
  { tier: "BOOTH", note: "招商中" }
];

export function SponsorLogoGrid({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {slots.map((s, i) => (
        <div
          key={i}
          className={`sponsor-slot ${dark ? "" : "light"} aspect-[16/9] rounded-2xl flex flex-col items-center justify-center text-center p-4`}
        >
          <div
            className={`text-[10px] uppercase tracking-[0.3em] ${
              dark ? "text-white/40" : "text-ink-muted"
            }`}
          >
            {s.tier}
          </div>
          <div
            className={`mt-2 text-sm ${
              dark ? "text-white/55" : "text-ink-soft"
            }`}
          >
            {s.note}
          </div>
        </div>
      ))}
    </div>
  );
}
