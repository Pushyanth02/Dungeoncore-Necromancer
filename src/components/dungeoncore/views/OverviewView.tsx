"use client";

import { useState } from "react";
import { ARCS, CH, OVERVIEW } from "@/lib/story-data";
import { useDc } from "@/lib/dungeoncore/store";
import { pad } from "@/lib/dungeoncore/utils";
import { asset } from "@/lib/asset";

const prose = CH.filter(c => c.mode === "prose").length;
const arcs = ARCS.map((arc, i) => ({
  ...arc, chapters: CH.filter(c => c.arc === i),
}));

function BookmarkIcon({filled = false}: {filled?: boolean}) {
  return <svg width="18" height="20" viewBox="0 0 20 22" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M4 3Q4 2 5 2H15Q16 2 16 3V20L10 16L4 20Z"/>
  </svg>;
}

export function OverviewView() {
  const open = useDc(s => s.openChapter);
  const last = useDc(s => s.lastChapter);
  const saved = useDc(s => s.bookmarks);
  const read = useDc(s => s.readChapters);
  const progress = useDc(s => s.chProgressMap);
  const bookmark = useDc(s => s.toggleBookmark);
  const replay = useDc(s => s.setBooted);
  const stability = useDc(s => s.stability);
  const [expanded, setExpanded] = useState([0]);
  const [spoilers, setSpoilers] = useState(false);

  return (
    <div className="library">
      <section className="cover">
        <img className="cover-art" alt="Five lantern bearers descend toward the blue pulse beneath the stone." width="1536" height="1024" fetchPriority="high"
          src={asset("/art/pulse.webp")}
          srcSet={asset("/art/pulse-small.webp") + " 768w, " + asset("/art/pulse.webp") + " 1536w"}
          sizes="(max-width: 700px) 95vw, 55vw" />
        <div className="cover-text">
          <div className="eyebrow">Dark fantasy <span>✦</span> Serial novel</div>
          <h1>Dungeoncore<br/><em>Necromancer</em></h1>
          <p>Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops.</p>
          <div className="cover-actions">
            <button className="begin" onClick={() => open(last ?? 0)}>
              <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true">
                <path d="M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21"/>
              </svg>
              {last == null ? "Begin reading" : "Continue · Ch. " + pad(last+1)}
            </button>
            <button className="replay" onClick={() => replay(false)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 2L13 8L3 14Z"/></svg>
              Replay opening
            </button>
          </div>
          {last !== null && <div className="last-read">{CH[last].title} · {Math.round(100*(progress[last] ?? 0))}%</div>}
        </div>
      </section>

      <div className="library-grid">
        <section aria-labelledby="chapters-title">
          <div className="library-heading">
            <h2 id="chapters-title">Chapters</h2>
            <span>{prose} in full · {CH.length-prose} outlines</span>
          </div>
          {arcs.map((arc, i) => {
            const active = expanded.includes(i);
            return <div className="volume" key={arc.n}>
              <button className="volume-heading" aria-expanded={active}
                onClick={() => setExpanded(active ? expanded.filter(n => n !== i) : [...expanded,i])}>
                <img src={asset(arc.img)} width="78" height="56" loading="lazy" alt=""/>
                <span>
                  <small>Arc {arc.n} &nbsp; · &nbsp; {arc.s}</small>
                  {i < 3 || spoilers ? arc.t.toLowerCase() : "Later chapters"}
                </span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 7L10 13L16 7"/></svg>
              </button>
              {active && <div className="contents-list">
                {i >= 3 && !spoilers && <button className="reveal" onClick={() => setSpoilers(true)}>Show later arc titles (spoilers)</button>}
                {arc.chapters.map(c => {
                  const idx = c.n - 1;
                  const marked = saved.includes(idx);
                  return <div className="contents-row" key={c.n}>
                    <button onClick={() => open(idx)}>
                      <span className="folio">{pad(c.n)}</span>
                      <span>{c.title} {read.includes(idx) && <span aria-label="Read">✓</span>}</span>
                      <small className={"kind-" + c.mode}>{c.mode === "prose" ? "Full prose" : "Outline"}</small>
                    </button>
                    <button className="save" aria-label={(marked ? "Remove bookmark for " : "Bookmark ") + c.title} aria-pressed={marked} onClick={() => bookmark(idx)}>
                      <BookmarkIcon filled={marked}/>
                    </button>
                  </div>;
                })}
              </div>}
            </div>;
          })}
        </section>
        <aside className="shelf">
          <h2>Your library</h2>
          <div className="ledger">
            <div className="ledger-stat"><span>Reading progress</span><b>{read.length} / {CH.length}</b></div>
            <progress value={read.length} max={CH.length} aria-label="Chapters marked as read"/>
            <h3><BookmarkIcon/> Bookmarks <span>{saved.length}</span></h3>
            {saved.length ? saved.map(i => <button className="saved-chapter" key={i} onClick={() => open(i)}>{pad(i+1)} &nbsp; {CH[i].title}</button>)
              : <p>Use the ribbon beside a chapter to save it here.</p>}
          </div>
          <div className="cycle-info"><span>Cycle 27,072</span><span>Stability {stability.toFixed(1)}%</span></div>
          <details className="authors-notes">
            <summary>Author’s notes · Spoilers</summary>
            <p>{OVERVIEW.hero.blurb}</p>
            {OVERVIEW.principles.map(p => <div key={p.n}><h3>{p.title}</h3><p>{p.body}</p></div>)}
          </details>
        </aside>
      </div>
    </div>
  );
}
