// Endless horizontal scroll. Used for the festival keyword strip in heroes.
// Pure CSS (Tailwind keyframe `marquee` set in tailwind.config.ts).

export function Marquee({
  items,
  fast,
  divider = "·"
}: {
  items: string[];
  fast?: boolean;
  divider?: string;
}) {
  // Duplicate the list so the loop is seamless when transform: -50%.
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden">
      <div
        className={`flex w-max ${fast ? "animate-marquee-fast" : "animate-marquee"} gap-8 whitespace-nowrap`}
      >
        {doubled.map((it, i) => (
          <span
            key={i}
            className="text-sm uppercase tracking-[0.25em] text-white/55 flex items-center gap-8"
          >
            {it}
            <span className="text-white/25">{divider}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
