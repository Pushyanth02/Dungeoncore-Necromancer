"use client";

import { MusicPlayer } from "./MusicPlayer";
import { asset } from "@/lib/asset";
import { useDc } from "@/lib/dungeoncore/store";
import { SIDEBAR_SECTIONS } from "@/lib/story-data";

const labels = { overview: "Library", manuscript: "Reader", world: "World Codex", craft: "Craft & Endings", easter: "Secrets" };

export function TopBar({ menuBtnRef, onGlyphClick }: {
  menuBtnRef: React.RefObject<HTMLButtonElement | null>;
  onGlyphClick: () => void;
}) {
  const section = useDc(s => s.section);
  const goSection = useDc(s => s.goSection);
  const openChapter = useDc(s => s.openChapter);
  const last = useDc(s => s.lastChapter);
  const progress = useDc(s => s.progress);
  const drawer = useDc(s => s.mobileOpen);
  const setMobile = useDc(s => s.setMobileOpen);
  const search = useDc(s => s.setCmdkOpen);
  const settings = useDc(s => s.setSettingsOpen);
  const shortcuts = useDc(s => s.setShortcutsOpen);

  return (
    <header className="topbar masthead">
      <button className="menubtn" ref={menuBtnRef} onClick={() => setMobile(!drawer)}
        aria-expanded={drawer} aria-label="Toggle navigation menu">
        <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
      </button>
      <div className="imprint" inert={drawer}>
        <button onClick={onGlyphClick} aria-label="Core emblem"><img src={asset("/icon.svg")} alt="" width="39" height="39" /></button>
        <button onClick={() => goSection("overview")}>The Archive</button>
      </div>
      <nav aria-label="Main sections" className="desk-nav">
        {SIDEBAR_SECTIONS.map(({ id }) =>
          <button key={id} aria-current={section === id ? "page" : undefined}
            onClick={() => id === "manuscript" ? openChapter(last ?? 0) : goSection(id)}>
            {labels[id]}
          </button>
        )}
      </nav>
      <div className="mast-tools" inert={drawer}>
        <button onClick={() => search(true)} aria-label="Search the archive" title="Search (Ctrl or ⌘ K)">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <span>Search</span>
        </button>
        <button onClick={() => settings(true)} aria-label="Open reading settings" title="Reading settings">Aa</button>
        <MusicPlayer />
        <button className="keyboard-btn" onClick={() => shortcuts(true)} aria-label="Show keyboard shortcuts" title="Shortcuts (?)">
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="1" y="5" width="22" height="14" rx="3"/><path d="M5 9h.1m3.4 0h.1M12 9h.1m3.4 0h.1M19 9h.1M5 12h.1m3.4 0h.1M12 12h.1m3.4 0h.1M19 12h.1M8 15h8"/>
          </svg>
        </button>
      </div>
      <div className="scrollprogress" aria-hidden="true">
        <div className="scrollprogress__bar" style={{width: progress * 100 + "%"}}/>
      </div>
    </header>
  );
}
