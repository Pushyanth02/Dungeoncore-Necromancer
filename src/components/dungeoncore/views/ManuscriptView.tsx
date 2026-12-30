"use client";

import { useRef, useState } from "react";
import { ARCS, CH, CHAPTER_BADGES } from "@/lib/story-data";
import type { Chapter, ProseBlock } from "@/lib/story-data";
import { useDc, type ReadingSettings } from "@/lib/dungeoncore/store";
import { chapterUrl } from "@/lib/dungeoncore/navigation";
import { pad, prefersReduced, vibrate } from "@/lib/dungeoncore/utils";

/** ProseBody — renders the blocks of a prose-mode chapter, with a mini-TOC of memory blocks. */
function ProseBody({
  blocks,
  settings,
}: {
  blocks: ProseBlock[];
  settings: ReadingSettings;
}) {
  const cls = `prose prose--${settings.readingWidth} prose--lh-${settings.lineHeight}${
    settings.fontFamily === "mono" ? " prose--mono" : ""
  }`;
  const memBlocks = blocks
    .map((b, i) => ({ b, i }))
    .filter(({ b }) => b.t === "mem");
  const tocRef = useRef<HTMLDivElement>(null);

  const scrollToBlock = (i: number) => {
    const el = tocRef.current?.querySelector<HTMLElement>(`[data-block="${i}"]`);
    el?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
  };

  return (
    <div ref={tocRef}>
      {memBlocks.length > 1 && (
        <div className="chtoc">
          <div className="chtoc__label">CONTENTS</div>
          <div className="chtoc__items">
            {memBlocks.map(({ b, i }, mi) => (
              <button
                key={i}
                className="chtoc__item"
                onClick={() => scrollToBlock(i)}
              >
                {String(mi + 1).padStart(2, "0")} ·{" "}
                {(b as { label: string }).label
                  .replace(/^\[?\s*/, "")
                  .replace(/\s*\]?\s*$/, "")
                  .slice(0, 28)}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className={cls}>
        {blocks.map((b, i) => {
          if (b.t === "p") return <p className="prose__p" key={i} data-block={i}>{b.x}</p>;
          if (b.t === "end") return <p className="prose__end" key={i} data-block={i}>{b.x}</p>;
          if (b.t === "quote") return <p className="prose__quote" key={i} data-block={i}>{b.x}</p>;
          return (
            <div className="mem" key={i} data-block={i}>
              <span className="mem__label">{b.label}</span>
              <span className="mem__text">{b.x}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** TreatBody — structured treatment-mode chapter: synopsis, beats, fragments, register. */
function TreatBody({ c }: { c: Chapter }) {
  const [beatsExpanded, setBeatsExpanded] = useState(false);
  const BEAT_PREVIEW = 3;
  const allBeats = c.beats!;
  const hiddenCount = allBeats.length - BEAT_PREVIEW;
  return (
    <div className="treat">
      <p className="treat__syn">{c.syn}</p>
      <div className="treatgrid">
        <div className="tcard">
          <div className="tcard__label">KEY BEATS &amp; PLANTED SEEDS</div>
          <ul>
            {allBeats.map((b, i) => (
              <li key={i} className={i >= BEAT_PREVIEW && !beatsExpanded ? "extra-beat" : undefined} dangerouslySetInnerHTML={{ __html: b }} />
            ))}
          </ul>
          {hiddenCount > 0 && (
            <button
              className="tcard__more"
              onClick={() => setBeatsExpanded((v) => !v)}
              aria-expanded={beatsExpanded}
            >
              {beatsExpanded ? "▲ SHOW LESS" : `▼ SHOW ${hiddenCount} MORE BEAT${hiddenCount === 1 ? "" : "S"}`}
            </button>
          )}
        </div>
        {c.frag && c.frag.length > 0 && (
          <div className="tcard tcard--frag">
            <div className="tcard__label">RECOVERED MEMORY FRAGMENTS</div>
            {c.frag.map((f, i) => (
              <div key={i} style={{ marginBottom: "var(--sp-3)" }}>
                <div className="frag__label">{f.label}</div>
                <div className="frag__text">{f.x}</div>
              </div>
            ))}
          </div>
        )}
        {c.reg && (
          <div className="tcard tcard--register">
            <div className="tcard__label">EMOTIONAL REGISTER</div>
            <p>{c.reg}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** ChapterNav — prev/next chapter strip. */
function ChapterNav({ ch }: { ch: number }) {
  const openChapter = useDc((s) => s.openChapter);
  const prev = ch > 0 ? CH[ch - 1] : null;
  const next = ch < CH.length - 1 ? CH[ch + 1] : null;
  return (
    <nav className="chapnav" aria-label="Chapter navigation">
      <button
        className="chapnav__btn"
        disabled={!prev}
        onClick={() => openChapter(ch - 1)}
      >
        <span className="dir">← PREVIOUS</span>
        <span className="ttl">{prev ? prev.title : "—"}</span>
      </button>
      <span className="chapnav__mid">
        {pad(ch + 1)} / {pad(CH.length)}
      </span>
      <button
        className="chapnav__btn chapnav__btn--next"
        disabled={!next}
        onClick={() => openChapter(ch + 1)}
      >
        <span className="dir">{next && next.mode === "treat" && CH[ch].mode === "prose" ? "NEXT · OUTLINE →" : "NEXT →"}</span>
        <span className="ttl">{next ? next.title : "—"}</span>
      </button>
    </nav>
  );
}

/** ManuscriptView — the main reading surface (prose or treatment). */
export function ManuscriptView() {
  const ch = useDc((s) => s.ch);
  const settings = useDc((s) => s.settings);
  const bookmarks = useDc((s) => s.bookmarks);
  const readChapters = useDc((s) => s.readChapters);
  const chProgressMap = useDc((s) => s.chProgressMap);
  const resumeVisible = useDc((s) => s.resumeVisible);
  const setResumeVisible = useDc((s) => s.setResumeVisible);
  const toggleBookmark = useDc((s) => s.toggleBookmark);
  const toggleRead = useDc((s) => s.toggleRead);
  const setAnnounce = useDc((s) => s.setAnnounce);

  const c = CH[ch];
  const arc = ARCS[c.arc];
  const anchor = useDc(s => s.anchors[ch]);
  const [fallback, setFallback] = useState("");
  const bookmarked = bookmarks.includes(ch);
  const isRead = readChapters.includes(ch);
  const chProgress = chProgressMap[ch] ?? 0;

  const onResume = () => {
    const frac = chProgressMap[ch] ?? 0;
    setResumeVisible(false);
    requestAnimationFrame(() => {
      const block = anchor && /^\d+$/.test(anchor)
        ? document.querySelector<HTMLElement>(`[data-block="${anchor}"]`) : null;
      const height = document.documentElement.scrollHeight - innerHeight;
      window.scrollTo({ top: block ? block.getBoundingClientRect().top + scrollY - 95 : frac * height, behavior: "instant" });
    });
  };

  const onShare = async () => {
    const url = new URL(chapterUrl(ch), window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setFallback("");
      setAnnounce(`Link to chapter ${ch + 1} copied to clipboard`);
    } catch {
      setFallback(url);
      setAnnounce("Copy the selected chapter link manually");
    }
  };

  const onPrintChapter = () => {
    vibrate(10);
    setAnnounce(
      `Opening print dialog for chapter ${ch + 1} — choose "Save as PDF" to download`
    );
    // Allow the screen-reader announcement to register before the (blocking)
    // native print dialog opens. The browser's print dialog lets the user save
    // the chapter as a PDF with fully selectable text.
    window.setTimeout(() => window.print(), 80);
  };

  return (
    <div className="view reading" key={ch}>
      <div className="ms">
        <div className="ms__num">ARC {arc.n} &nbsp; / &nbsp; CHAPTER {pad(c.n)} / {pad(CH.length)}</div>
        <div className="chapter-toolbar">
          <h1 className="ms__title" style={{ flex: 1 }}>{c.title}</h1>
          <button
            className="read-btn"
            onClick={onShare}
            aria-label="Copy link to this chapter"
            title="Copy link to this chapter"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 8a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2M10 8a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
          <button
            className={`read-btn${isRead ? " read-btn--read" : ""}`}
            onClick={() => toggleRead(ch)}
            aria-label={isRead ? "Mark as unread" : "Mark as read"}
            aria-pressed={isRead}
            title={isRead ? "Mark as unread" : "Mark as read"}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8.5l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className={`bookmark-btn${bookmarked ? " bookmark-btn--active" : ""}`}
            onClick={() => toggleBookmark(ch)}
            aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
            aria-pressed={bookmarked}
            title={bookmarked ? "Remove bookmark" : "Add bookmark"}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill={bookmarked ? "currentColor" : "none"} aria-hidden="true">
              <path d="M4 2v12l4-3 4 3V2H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className="read-btn"
            onClick={onPrintChapter}
            aria-label="Print chapter or save as PDF"
            title="Print chapter or save as PDF"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6V2h8v4M4 11H2.5A1.5 1.5 0 011 9.5V7a1.5 1.5 0 011.5-1.5h11A1.5 1.5 0 0115 7v2.5A1.5 1.5 0 0113.5 11H12M4 9h8v5H4z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        {fallback.endsWith(chapterUrl(ch)) &&
          <input aria-label="Chapter link" readOnly value={fallback} onFocus={e=>e.target.select()} ref={el=> { if(el) el.select(); }} />}
        <div className="ms__badges">
          <span className={`badge ${c.mode === "prose" ? "badge--prose" : "badge--treat"}`}>
            {c.mode === "prose" ? CHAPTER_BADGES.prose : CHAPTER_BADGES.treat}
          </span>
          {c.boss && <span className="badge badge--boss">{CHAPTER_BADGES.boss}</span>}
          <span className="badge">{CHAPTER_BADGES.cycle}</span>
        </div>
      </div>
      <div className="chprogress" aria-hidden="true">
        <div className="chprogress__bar" style={{ width: `${chProgress * 100}%` }} />
      </div>
      {resumeVisible && (
        <div className="resume" role="status">
          <span className="resume__label">⏵ CONTINUE READING</span>
          <span className="resume__info">
            Chapter {pad(c.n)} · <span className="resume__pct">{Math.round(chProgress * 100)}%</span>
          </span>
          <button className="resume__btn" onClick={onResume}>RESUME</button>
          <button
            className="resume__close"
            onClick={() => setResumeVisible(false)}
            aria-label="Dismiss resume prompt"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
      {c.mode === "prose" ? (
        <ProseBody blocks={c.blocks!} settings={settings} />
      ) : (
        <TreatBody c={c} />
      )}
      {c.mode === "prose" && CH[ch+1]?.mode === "treat" &&
        <p className="outline-note">You’ve reached the end of the published prose. Chapter {ch+2} continues as an outline and reveals future events.</p>}
      <ChapterNav ch={ch} />
    </div>
  );
}
