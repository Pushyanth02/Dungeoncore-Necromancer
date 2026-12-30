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
  entryId?: string;
  factionIndex?: number;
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
    if (c.beats) parts.push(...c.beats.map(stripHtml));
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
  FAC.forEach((f, fi) => {
    const parts = [f.n, f.p];
    f.rows.forEach((r) => parts.push(r[0] + " " + stripHtml(r[1])));
    f.rel.forEach((r) => parts.push(r[0] + " " + r[1]));
    if (f.echo) parts.push(f.echo);
    if (f.vector) parts.push(f.vector);
    const text = parts.join(" \n ");
    results.push({
      group: "faction",
      entryId: `faction-${fi}`, factionIndex: fi,
      title: f.n,
      snippet: text,
      target: "world",
    });
  });

  // Chronology events
  CHRONO.forEach((era, ei) => {
    era.evts.forEach((e, i) => {
      const text = [e.y, e.t, e.d, e.echo || "", e.foreshadow || ""].join(" \n ");
      results.push({
        group: "chronology",
        entryId: `event-${ei}-${i}`,
        title: `${era.era} — ${e.y}: ${e.t}`,
        snippet: text,
        target: "world",
      });
    });
  });

  // Antagonists
  ANT.forEach((a, i) => {
    const text = [a.n, a.ep, a.ill, a.twist, stripHtml(a.hum), a.echo || "", a.foreshadow || ""].join(" \n ");
    results.push({
      group: "antagonist",
      entryId: `antagonist-${i}`,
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
      entryId: `clue-${i}`,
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

  const term = q.toLowerCase();
  const number = term.match(/^(?:ch(?:apter)?\.?\s*)?0*(\d+)$/);
  const groups = new Map<SearchGroup, { item: SearchResult; score: number }[]>();
  for (const item of index) {
    const title = (item.chapterIdx === undefined ? item.title : CH[item.chapterIdx].title).toLowerCase();
    const body = item.snippet?.toLowerCase() ?? "";
    let score: number;
    if (number && item.chapterIdx === Number(number[1]) - 1) score = 0;
    else if (title === term || item.title.toLowerCase() === term) score = 1;
    else if (title.startsWith(term)) score = 2;
    else if (title.includes(term)) score = 3;
    else if (body.includes(term)) score = 4;
    else if (fuzzy(term, title)) score = 5;
    else continue;
    const group = groups.get(item.group) ?? [];
    group.push({ item, score });
    groups.set(item.group, group);
  }
  // Keep headings contiguous, but surface the strongest group first.
  return [...groups.values()]
    .map(group => group.sort((a, b) => a.score - b.score))
    .sort((a, b) => a[0].score - b[0].score)
    .flatMap(group => group.slice(0, GROUP_CAPS[group[0].item.group]).map(({ item }) => ({
      ...item,
      snippet: item.snippet ? makeSnippet(item.snippet, q) : undefined,
    })));
}
