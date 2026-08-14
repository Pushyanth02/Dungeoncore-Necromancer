/**
 * dungeoncore/search.ts
 *
 * Unified full-archive search index used by the command palette (⌘K).
 *
 * Searches across: navigation sections, all 63 chapters (titles + full prose
 * + synopses + beats + memory fragments), 8 factions, the chronology
 * timeline, antagonist dossiers, and the foreshadowing registry.
 *
 * Extracted from the former ResearchView so the ⌘K command palette — the
 * single header search entry point — can reach every corner of the archive.
 */

import {
  ANT,
  CH,
  CHRONO,
  FAC,
  FS,
  SIDEBAR_SECTIONS,
} from "@/lib/story-data";
import type { SectionId } from "@/lib/story-data";
import { fuzzy, pad } from "./utils";

export type SearchGroup =
  | "section"
  | "chapter"
  | "faction"
  | "chronology"
  | "antagonist"
  | "foreshadow";

export interface SearchResult {
  group: SearchGroup;
  title: string;
  /** Short text snippet (with match context) shown in the palette. */
  snippet?: string;
  /** Chapter index (only for chapter results). */
  chapterIdx?: number;
  /** Which top-level section to navigate to when this result is chosen. */
  target: SectionId;
}

export const GROUP_LABELS: Record<SearchGroup, string> = {
  section: "SECTIONS",
  chapter: "CHAPTERS",
  faction: "FACTIONS",
  chronology: "CHRONOLOGY",
  antagonist: "ANTAGONISTS",
  foreshadow: "FORESHADOW",
};

/** Cap per group so the palette stays snappy and readable. */
export const GROUP_CAPS: Record<SearchGroup, number> = {
  section: 5,
  chapter: 8,
  faction: 3,
  chronology: 4,
  antagonist: 3,
  foreshadow: 4,
};

/** Extract all prose text from a chapter into a single searchable string. */
function chapterText(idx: number): string {
  const c = CH[idx];
  const parts: string[] = [c.title];
  if (c.mode === "prose" && c.blocks) {
    for (const b of c.blocks) {
      if (b.t === "p" || b.t === "end" || b.t === "quote") parts.push(b.x);
      else if (b.t === "mem") parts.push(b.label + " " + b.x);
    }
  } else {
    if (c.syn) parts.push(c.syn);
    if (c.beats) parts.push(...c.beats);
    if (c.frag) c.frag.forEach((f) => parts.push(f.label + " " + f.x));
    if (c.reg) parts.push(c.reg);
  }
  return parts.join(" \n ");
}

/** Build a snippet around the first match, ~140 chars. */
function makeSnippet(text: string, query: string): string {
  if (!query) return text.slice(0, 140) + (text.length > 140 ? "…" : "");
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, 140) + (text.length > 140 ? "…" : "");
  const start = Math.max(0, idx - 60);
  const end = Math.min(text.length, idx + query.length + 80);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < text.length ? "…" : "";
  return prefix + text.slice(start, end).trim() + suffix;
}

/** Strip inline HTML tags from a string (for snippet display). */
function stripHtml(s: string): string {
  return s.replace(/<[^>]+>/g, "");
}

/** Build the complete search index from all story data. */
export function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  // Navigation sections
  for (const s of SIDEBAR_SECTIONS) {
    results.push({
      group: "section",
      title: s.label,
      snippet: undefined,
      target: s.id,
    });
  }

  // Chapters — index the full text so a quote finds its chapter
  for (let i = 0; i < CH.length; i++) {
    const c = CH[i];
    const text = chapterText(i);
    results.push({
      group: "chapter",
      title: `Ch ${pad(c.n)}: ${c.title}`,
      snippet: text,
      chapterIdx: i,
      target: "manuscript",
    });
  }

  // Factions
  FAC.forEach((f) => {
    const parts = [f.n, f.p];
    f.rows.forEach((r) => parts.push(r[0] + " " + stripHtml(r[1])));
    f.rel.forEach((r) => parts.push(r[0] + " " + r[1]));
    if (f.echo) parts.push(f.echo);
    if (f.vector) parts.push(f.vector);
    const text = parts.join(" \n ");
    results.push({
      group: "faction",
      title: f.n,
      snippet: text,
      target: "world",
    });
  });

  // Chronology events
  CHRONO.forEach((era) => {
    era.evts.forEach((e) => {
      const text = [e.y, e.t, e.d, e.echo || "", e.foreshadow || ""].join(" \n ");
      results.push({
        group: "chronology",
        title: `${era.era} — ${e.y}: ${e.t}`,
        snippet: text,
        target: "world",
      });
    });
  });

  // Antagonists
  ANT.forEach((a) => {
    const text = [a.n, a.ep, a.ill, a.twist, stripHtml(a.hum), a.echo || "", a.foreshadow || ""].join(" \n ");
    results.push({
      group: "antagonist",
      title: a.n,
      snippet: text,
      target: "world",
    });
  });

  // Foreshadowing
  FS.forEach((row, i) => {
    const text = row.join(" \n ");
    results.push({
      group: "foreshadow",
      title: `Foreshadow ${i + 1}: ${row[0]}`,
      snippet: text,
      target: "craft",
    });
  });

  return results;
}

/**
 * Run a fuzzy search against the index.
 * Returns results grouped and capped, with match-context snippets.
 */
export function search(query: string, index: SearchResult[]): SearchResult[] {
  const q = query.trim();
  if (!q) return [];

  const byGroup: Record<SearchGroup, SearchResult[]> = {
    section: [],
    chapter: [],
    faction: [],
    chronology: [],
    antagonist: [],
    foreshadow: [],
  };

  for (const r of index) {
    // Sections match on title only; everything else matches on title + snippet.
    const haystack = r.snippet ? `${r.title} ${r.snippet}` : r.title;
    if (!fuzzy(q, haystack)) continue;
    const capped = byGroup[r.group];
    if (capped.length >= GROUP_CAPS[r.group]) continue;
    capped.push({
      ...r,
      snippet: r.snippet ? makeSnippet(r.snippet, q) : undefined,
    });
  }

  // Flatten in display order: sections → chapters → factions → chronology → antagonists → foreshadow
  const order: SearchGroup[] = [
    "section",
    "chapter",
    "faction",
    "chronology",
    "antagonist",
    "foreshadow",
  ];
  return order.flatMap((g) => byGroup[g]);
}
