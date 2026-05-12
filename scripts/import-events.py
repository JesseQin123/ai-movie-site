"""
One-shot: read the Tech Week NYC CSV, emit a trimmed TypeScript module.
Truncates descriptions, normalizes topics/formats to arrays, drops empties.
"""
import csv, json, re, sys
from pathlib import Path

src = Path("/Users/jesseqin/Downloads/techweek_nyc_enriched.csv")
out = Path("/Users/jesseqin/dev/ai_movie_site/src/content/techweek-events.ts")

def split_pipe(s):
    return [x.strip() for x in (s or "").split(";") if x.strip()]

def trunc(s, n=180):
    s = (s or "").strip()
    s = re.sub(r"\s+", " ", s)
    return s[:n] + ("…" if len(s) > n else "")

events = []
with src.open() as f:
    for r in csv.DictReader(f):
        events.append({
            "id": int(r["id"]),
            "date": r["date"],
            "time": r["time"][:5],
            "daypart": r["daypart"],
            "name": (r["name"] or "").strip(),
            "company": (r["company"] or "").strip(),
            "location": (r["location"] or "").strip(),
            "inviteOnly": r["isInviteOnly"] == "True",
            "topics": split_pipe(r["topics"]),
            "formats": split_pipe(r["formats"]),
            "blurb": trunc(r["description"], 180),
            "url": (r["externalHref"] or "").strip(),
        })

# Sort: date asc, time asc
events.sort(key=lambda e: (e["date"], e["time"]))

ts = (
    "// AUTO-GENERATED from techweek_nyc_enriched.csv — do not edit by hand.\n"
    "// Regenerate: python scripts/import-events.py\n\n"
    "export type TechWeekEvent = {\n"
    "  id: number;\n"
    "  date: string;\n"
    "  time: string;\n"
    "  daypart: string;\n"
    "  name: string;\n"
    "  company: string;\n"
    "  location: string;\n"
    "  inviteOnly: boolean;\n"
    "  topics: string[];\n"
    "  formats: string[];\n"
    "  blurb: string;\n"
    "  url: string;\n"
    "};\n\n"
    "export const TECHWEEK_EVENTS: TechWeekEvent[] = "
    + json.dumps(events, ensure_ascii=False, indent=0)
    + ";\n"
)

out.write_text(ts)
print(f"wrote {out} — {len(events)} events, {out.stat().st_size // 1024} KB")
