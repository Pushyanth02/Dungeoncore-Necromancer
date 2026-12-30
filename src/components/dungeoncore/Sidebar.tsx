"use client";

import { asset } from "@/lib/asset";
import { ARCS, CH, SIDEBAR_HEADER, SIDEBAR_SECTIONS } from "@/lib/story-data";
import type { Chapter } from "@/lib/story-data";
import { useMediaQuery } from "@/lib/dungeoncore/hooks";
import { useDc } from "@/lib/dungeoncore/store";
import { pad } from "@/lib/dungeoncore/utils";
import { ProgressRing } from "./ProgressRing";

/** Chapters grouped by arc index — ARCS/CH are module constants, so compute once. */
const CHAPTERS_BY_ARC: { c: Chapter; idx: number }[][] = ARCS.map((_, ai) =>
  CH.map((c, idx) => ({ c, idx })).filter(({ c }) => c.arc === ai)
);

/**
 * Sidebar — left navigation: sections, chapter tree (by arc), bookmarks.
 * On mobile it slides in as a drawer (controlled by `mobileOpen`).
 *
 * Reads state from the store; the only ref it needs is `sidebarRef`/`activeChRef`
 * for focus management and scroll-into-view, which remain in the root component.
 */
export function Sidebar({
  sidebarRef,
  activeChRef,
}: {
  sidebarRef: React.RefObject<HTMLElement | null>;
  activeChRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const small = useMediaQuery("(max-width: 767px)");
  const section = useDc((s) => s.section);
  const ch = useDc((s) => s.ch);
  const openArcs = useDc((s) => s.openArcs);
  const mobileOpen = useDc((s) => s.mobileOpen);
  const bookmarks = useDc((s) => s.bookmarks);
  const readChapters = useDc((s) => s.readChapters);
  const goSection = useDc((s) => s.goSection);
  const toggleArc = useDc((s) => s.toggleArc);
  const openChapter = useDc((s) => s.openChapter);
  const setMobileOpen = useDc((s) => s.setMobileOpen);

  const progressPct = readChapters.length / CH.length;

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar__scrim"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <nav
        className={`sidebar${mobileOpen ? " open" : ""}`}
        ref={sidebarRef}
        inert={small && !mobileOpen}
        role={mobileOpen ? "dialog" : undefined}
        aria-modal={mobileOpen ? "true" : undefined}
        aria-label={mobileOpen ? "Archive navigation menu" : "Archive navigation"}
      >
        <div className="sidebar__head">
          <div
            className="sidebar__brand-emblem"
            onClick={() => goSection("overview")}
            role="button"
            tabIndex={0}
            aria-label="Go to Overview"
            title="Dungeoncore Archive"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goSection("overview");
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <img
              src={asset("/icon.svg")}
              alt=""
              className="sidebar__icon-img"
              width={28}
              height={28}
              aria-hidden="true"
            />
          </div>
          <div className="sidebar__head-text">
            <div className="h">{SIDEBAR_HEADER.h}</div>
            <div className="s">{SIDEBAR_HEADER.s}</div>
          </div>
          <ProgressRing pct={progressPct} />
        </div>
        {mobileOpen && SIDEBAR_SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`navitem${section === s.id ? " active" : ""}`}
            onClick={() => goSection(s.id)}
            aria-current={section === s.id ? "true" : undefined}
          >
            <span className="navitem__num">{s.num}</span>
            <span>{s.label}</span>
          </button>
        ))}
        <div
          style={{
            padding: "var(--sp-4) var(--sp-5) var(--sp-2)",
            borderTop: "1px solid var(--border)",
            marginTop: "var(--sp-3)",
          }}
        >
          <span
            style={{
              fontSize: "9px",
              letterSpacing: "0.3em",
              color: "var(--ink-dim)",
            }}
          >
            CHAPTER INDEX
          </span>
        </div>
        <div className="tree">
          {ARCS.map((arc, ai) => {
            const open = openArcs.includes(ai);
            const chapters = CHAPTERS_BY_ARC[ai];
            return (
              <div key={ai}>
                <button
                  className={`tree__arc${open ? " open" : ""}`}
                  onClick={() => toggleArc(ai)}
                  aria-expanded={open}
                >
                  <span className="car" aria-hidden="true">▸</span>
                  <span className="an">{arc.n}</span>
                  <span>{ai < 3 ? arc.t : arc.s}</span>
                </button>
                <div className="tree__chapters">
                  {chapters.map(({ c, idx }) => {
                    const active = section === "manuscript" && ch === idx;
                    const isRead = readChapters.includes(idx);
                    return (
                      <button
                        key={c.n}
                        className={`chbtn${active ? " active" : ""}${isRead ? " chbtn--read" : ""}`}
                        onClick={() => openChapter(idx)}
                        aria-current={active ? "true" : undefined}
                        ref={active ? activeChRef : undefined}
                      >
                        <span
                          className={`chbtn__dot ${c.mode === "prose" ? "p" : "t"}`}
                          aria-hidden="true"
                        />
                        <span className="chbtn__num">{pad(c.n)}</span>
                        <span>{c.title}</span>
                        {isRead && <span className="chbtn__read-dot" aria-label="read" />}
                        {c.boss && <span className="chbtn__boss">◆</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        {bookmarks.length > 0 && (
          <div className="bookmarks-sec">
            <div className="bookmarks-sec__head">
              <span aria-hidden="true">★</span> BOOKMARKS
            </div>
            {bookmarks.map((idx) => (
              <button
                key={idx}
                className="bookmark-item"
                onClick={() => openChapter(idx)}
              >
                <span className="bn">{pad(CH[idx].n)}</span>
                <span>{CH[idx].title}</span>
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
