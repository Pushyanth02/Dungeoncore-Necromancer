"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { ARCS, CH } from "@/lib/story-data";
import { useDc, useDcStore } from "@/lib/dungeoncore/store";
import { useFocusTrap } from "@/lib/dungeoncore/hooks";
import {
  buildSearchIndex,
  GROUP_LABELS,
  search,
  type SearchResult,
} from "@/lib/dungeoncore/search";

/**
 * CommandPalette — ⌘K unified full-archive search overlay.
 *
 * Searches across navigation sections, all 63 chapters (titles + full prose),
 * 8 factions, the chronology timeline, antagonist dossiers, and the
 * foreshadowing registry. Arrow keys to move, Enter to select, Esc to close.
 *
 * This is the single search entry point for the entire platform — the header
 * "SEARCH" button and the ⌘K shortcut both open this panel.
 */
export function CommandPalette() {
  const [query, setQuery] = useState("");
  const [excerpts, setExcerpts] = useState(false);
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const store = useDcStore();
  const goSection = useDc((s) => s.goSection);
  const openChapter = useDc((s) => s.openChapter);
  const setCmdkOpen = useDc((s) => s.setCmdkOpen);

  useFocusTrap(panelRef, true);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Build the full-archive search index once.
  const index = useMemo(() => buildSearchIndex(), []);

  // Filter + group results whenever the query changes.
  const results = useMemo(() => search(query, index), [query, index]);

  // Scroll the selected item into view.
  useEffect(() => {
    const item = listRef.current?.querySelectorAll<HTMLElement>(".cmdk-item")[sel];
    item?.scrollIntoView({ block: "nearest" });
  }, [sel, query]);

  const choose = (r: SearchResult) => {
    if (r.group === "chapter" && r.chapterIdx !== undefined) {
      openChapter(r.chapterIdx);
    } else {
      if (r.entryId) {
        const { openFacs } = store.getState();
        const fi = r.factionIndex;
        store.setState({
          ...(r.target === "world" && { worldTab: r.group === "faction" ? "factions" : r.group === "antagonist" ? "antag" : "chrono" }),
          ...(r.target === "craft" && { craftTab: "foreshadow" }),
          ...(fi !== undefined && !openFacs.includes(fi) && { openFacs: [...openFacs, fi] }),
          entryId: r.entryId, spoilers: true,
        });
      }
      goSection(r.target);
    }
    setCmdkOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(results.length - 1, s + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const r = results[sel];
      if (r) choose(r);
    }
  };

  const total = results.length;

  return (
    <div
      className="cmdk-overlay"
      onClick={() => setCmdkOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search the archive"
    >
      <div
        className="cmdk-panel cmdk-panel--wide"
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cmdk-inputwrap">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            className="cmdk-input"
            placeholder="Search the archive — chapters, factions, chronology, antagonists, foreshadow…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSel(0); }}
            onKeyDown={onKey}
            aria-label="Search query"
          />
        </div>
        <label className="excerpt-option">
          <input type="checkbox" checked={excerpts} onChange={e => setExcerpts(e.target.checked)} />
          Show excerpts (includes spoilers)
        </label>
        <div className="cmdk-list" ref={listRef}>
          {!query.trim() && (
            <div className="cmdk-hint">
              <div className="cmdk-hint__brand">
                <img
                  src={asset("/icon.svg")}
                  alt=""
                  className="cmdk-hint__icon"
                  width={28}
                  height={28}
                  aria-hidden="true"
                />
                <span className="cmdk-hint__brand-title">THE ARCHIVE SEARCH</span>
              </div>
              <p>Search across the entire archive:</p>
              <ul>
                <li><b>63 chapters</b> — titles, prose, synopses, beats, memory fragments</li>
                <li><b>8 factions</b> — names, mottos, histories, secrets</li>
                <li><b>Chronology</b> — every event from 2038 to the present cycle</li>
                <li><b>Antagonist dossiers</b> — illusions, twists, humanizing notes</li>
                <li><b>Foreshadowing</b> — all planted clues and payoffs</li>
              </ul>
              <p className="cmdk-hint-example">Try: <b>Mara</b>, <b>Chronite</b>, <b>lullaby</b>, <b>Gate</b>, <b>Voss</b></p>
            </div>
          )}
          {query.trim() && total === 0 && (
            <div className="cmdk-empty">No matches in the archive.</div>
          )}
          {results.map((r, flatIdx) => {
            const showGroupHeader = r.group !== results[flatIdx - 1]?.group;
            const isSelected = flatIdx === sel;
            return (
              <div key={r.entryId ?? r.title}>
                {showGroupHeader && (
                  <div className="cmdk-group">{GROUP_LABELS[r.group]}{r.entryId ? " · Opens spoilers" : ""}</div>
                )}
                <button
                  className={`cmdk-item${isSelected ? " selected" : ""}${excerpts && r.snippet ? " cmdk-item--has-snippet" : ""}`}
                  onClick={() => choose(r)}
                  onMouseMove={() => setSel(flatIdx)}
                >
                  <span className="cmdk-item__main">
                    <span className="cmdk-item__title">{r.title}</span>
                    {excerpts && r.snippet && (
                      <span className="cmdk-item__snippet">{r.snippet}</span>
                    )}
                  </span>
                  <span className="cmdk-item__meta">
                    {r.group === "chapter" && r.chapterIdx !== undefined
                      ? `ARC ${ARCS[CH[r.chapterIdx].arc].n}`
                      : GROUP_LABELS[r.group].replace(/S$/, "")}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <div className="cmdk-foot">
          <span><span className="k">↑↓</span> navigate</span>
          <span><span className="k">↵</span> select</span>
          <span><span className="k">esc</span> close</span>
          {total > 0 && (
            <span className="cmdk-foot__count">{total} results</span>
          )}
        </div>
      </div>
    </div>
  );
}
