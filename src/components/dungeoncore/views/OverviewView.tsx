"use client";

import { ARCS, CH, IMG, OVERVIEW, VIEW_META } from "@/lib/story-data";
import { useDc } from "@/lib/dungeoncore/store";
import { vibrate } from "@/lib/dungeoncore/utils";
import { SectionHead } from "../SectionHead";
import { FadeImg } from "../FadeImg";

/** OverviewView — landing view: hero, principles, arc spine, reading entry point. */
export function OverviewView() {
  const openChapter = useDc((s) => s.openChapter);
  const setAnnounce = useDc((s) => s.setAnnounce);
  const m = VIEW_META.overview;

  const onBeginReading = () => {
    vibrate(10);
    setAnnounce("Opening the manuscript at Chapter 1");
    openChapter(0);
  };

  return (
    <div className="view">
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <section className="hero" aria-label="Dungeoncore Necromancer — introduction">
        <FadeImg
          className="hero__img"
          src={IMG.core}
          alt="The Core — the protagonist's first awareness, a blue pulse beneath ancient stone, from the opening chapter."
        />
        <div className="hero__overlay">
          <div className="hero__tag">{OVERVIEW.hero.tag}</div>
          <h2 className="hero__title">{OVERVIEW.hero.title}</h2>
          <p className="hero__blurb">{OVERVIEW.hero.blurb}</p>
        </div>
      </section>
      <div
        className="notebox"
        dangerouslySetInnerHTML={{ __html: OVERVIEW.noteBox }}
      />

      {/* Entry point — open the manuscript at Chapter 1.
          Per-chapter printing (Save as PDF) is available from the manuscript
          view's toolbar; the static GitHub Pages build has no server-side PDF
          renderer, so the browser print dialog is used instead. */}
      <div className="download-bar">
        <button
          className="download-btn"
          onClick={onBeginReading}
          aria-label="Begin reading the manuscript at Chapter 1"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 2.5A1.5 1.5 0 014.5 1h7A1.5 1.5 0 0113 2.5v11a.5.5 0 01-.77.42L8 11.1l-4.23 2.82A.5.5 0 013 13.5v-11z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
          <span>BEGIN READING THE MANUSCRIPT</span>
        </button>
        <p className="download-hint">
          Opens Chapter 1 · use the print icon in any chapter to save it as a PDF
        </p>
      </div>

      <div className="sectionhead__tag" style={{ marginTop: "var(--sp-5)" }}>
        {OVERVIEW.principlesTag}
      </div>
      <div className="principles">
        {OVERVIEW.principles.map((p) => (
          <div className="prin" key={p.n}>
            <div className="prin__num">{p.n}</div>
            <h3 className="prin__title">{p.title}</h3>
            <p className="prin__body">{p.body}</p>
          </div>
        ))}
      </div>
      <div className="rule" />
      <div className="sectionhead__tag">{OVERVIEW.arcSpineTag}</div>
      <p className="sectionhead__sub" style={{ marginBottom: "var(--sp-5)" }}>
        {OVERVIEW.arcSpineSub}
      </p>
      <div className="arcspine">
        {ARCS.map((arc, ai) => {
          const firstCh = CH.findIndex((c) => c.arc === ai);
          return (
            <button
              className="arcspine__item"
              key={ai}
              onClick={() => openChapter(firstCh)}
            >
              <span className="arcspine__num">{arc.n}</span>
              <span className="arcspine__main">
                <span className="arcspine__title">{arc.t}</span>
                <span className="arcspine__range">{arc.s}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
