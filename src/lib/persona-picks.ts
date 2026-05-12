// Server-side curation: given a persona predicate and the full event list,
// pick the most "interesting" subset.
//
// Interesting = matches predicate, then ranked by:
//   1. spread across days (don't show 6 events on the same day)
//   2. spread across formats (variety)
//   3. earliest in the day with a known company name

import type { Persona } from "@/content/personas";
import type { TechWeekEvent } from "@/content/techweek-events";

export function pickForPersona(
  events: TechWeekEvent[],
  persona: Persona,
  count = 6
): TechWeekEvent[] {
  const matches = events.filter(persona.match);

  // Sort by date+time, then take spread across days
  matches.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const seenDays = new Map<string, number>();
  const seenFormats = new Map<string, number>();
  const picks: TechWeekEvent[] = [];

  for (const ev of matches) {
    if (picks.length >= count) break;
    const dayCount = seenDays.get(ev.date) || 0;
    const fmt = ev.formats[0] || "other";
    const fmtCount = seenFormats.get(fmt) || 0;
    // Cap 1 per day until each day represented, then 2 per day; cap 2 per format
    if (dayCount >= 2 || fmtCount >= 3) continue;
    if (!ev.company || !ev.name) continue;
    picks.push(ev);
    seenDays.set(ev.date, dayCount + 1);
    seenFormats.set(fmt, fmtCount + 1);
  }

  // If we still don't have count, fill from remaining matches
  if (picks.length < count) {
    for (const ev of matches) {
      if (picks.length >= count) break;
      if (picks.includes(ev)) continue;
      picks.push(ev);
    }
  }

  return picks;
}

export function summarize(events: TechWeekEvent[]) {
  const byDay = new Map<string, number>();
  const topicCounts = new Map<string, number>();
  for (const e of events) {
    byDay.set(e.date, (byDay.get(e.date) || 0) + 1);
    for (const t of e.topics) {
      topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
    }
  }
  return {
    total: events.length,
    days: Array.from(byDay.entries()).sort(),
    topTopics: Array.from(topicCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8),
    inviteOnly: events.filter((e) => e.inviteOnly).length
  };
}
