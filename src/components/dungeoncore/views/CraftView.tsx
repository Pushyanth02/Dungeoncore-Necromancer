"use client";

import { useMemo, useState } from "react";
import { asset } from "@/lib/asset";
import {
  FS,
  POSTCRED,
  POSTCRED_META,
  VEC,
  VECTORS_NOTE,
  VIEW_META,
} from "@/lib/story-data";
import { useDc } from "@/lib/dungeoncore/store";
import { fuzzy } from "@/lib/dungeoncore/utils";
import { SectionHead } from "../SectionHead";
import { SpoilerBanner } from "../SpoilerBanner";
import { FadeImg } from "../FadeImg";
import { TabbedView } from "../TabbedView";

/** ForeshadowView — filterable registry of planted clues and payoffs. */
export function ForeshadowView() {
  const m = VIEW_META.foreshadow;
  const [filter, setFilter] = useState("");
  const filtered = useMemo(
    () => FS.filter((row) => !filter || row.some((cell) => fuzzy(filter, cell))),
    [filter]
  );
  return (
    <div className="view">
      <SpoilerBanner text={m.spoilerBanner!} />
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      <div className="art-gallery">
        <FadeImg
          className="art-gallery__img"
          src="/art/foreshadow-shard.png"
          alt="A crystalline shard embedded in ancient stone, glowing with faint blue veins — concept art representing the foreshadowing threads."
          loading="lazy"
        />
        <FadeImg
          className="art-gallery__img"
          src="/art/foreshadow-journal.png"
          alt="An old weathered journal with ghostly blue light emanating from the text — concept art representing the archive of clues."
          loading="lazy"
        />
      </div>
      <div className="fs__filter">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          className="fs__filter-input"
          placeholder="Filter by planted, clue, payoff, or meaning…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter foreshadowing entries"
        />
        {filter && (
          <button
            className="fs__filter-clear"
            onClick={() => setFilter("")}
            aria-label="Clear filter"
          >
            ✕
          </button>
        )}
        <span className="fs__filter-count">
          {filtered.length} / {FS.length}
        </span>
      </div>
      <div className="fswrap">
        <table className="fs__table">
          <thead>
            <tr>
              <th>PLANTED</th>
              <th>THE CLUE</th>
              <th>PAID OFF</th>
              <th>WHAT IT MEANT</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="fs__empty">
                  No entries match &ldquo;{filter}&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((row, i) => (
                <tr key={i}>
                  <td className="pl" data-l="PLANTED">{row[0]}</td>
                  <td data-l="CLUE">{row[1]}</td>
                  <td className="po" data-l="PAYOFF">{row[2]}</td>
                  <td className="mn" data-l="MEANING">{row[3]}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** VectorsView — three terminal vectors + post-credits sequence. */
export function VectorsView() {
  const m = VIEW_META.vectors;
  return (
    <div className="view">
      <SpoilerBanner text={m.spoilerBanner!} />
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      <div className="art-gallery">
        <FadeImg
          className="art-gallery__img"
          src="/art/vectors-doors.png"
          alt="Three massive stone doors standing in a void of stars — concept art representing the three terminal vectors."
          loading="lazy"
        />
        <FadeImg
          className="art-gallery__img"
          src="/art/vectors-merge.png"
          alt="A lone figure at the edge of a cosmic abyss, looking into a spiral galaxy shaped like a heart — concept art representing the Merge."
          loading="lazy"
        />
      </div>
      <div className="vecgrid">
        {VEC.map((v, i) => (
          <div className={`vec${v.canon ? " vec--canon" : ""}`} key={i}>
            {v.canon && <div className="vec__canontag">CANONICAL</div>}
            <div className="vec__num">{v.n}</div>
            <h3 className="vec__title">{v.t}</h3>
            <div className="vec__status">{v.s}</div>
            <p className="vec__desc">{v.d}</p>
            <div className="vec__cost">
              <div className="save">▲ PRESERVES: {v.save}</div>
              <div className="kill">▼ DESTROYS: {v.kill}</div>
            </div>
          </div>
        ))}
      </div>
      <div
        className="notebox"
        style={{ marginTop: "var(--sp-7)" }}
        dangerouslySetInnerHTML={{ __html: VECTORS_NOTE }}
      />
      <div className="postcred">
        <div className="postcred__emblem" aria-hidden="true">
          <img
            src={asset("/icon.svg")}
            alt=""
            className="postcred__icon"
            width={48}
            height={48}
          />
        </div>
        <div className="postcred__head">{POSTCRED_META.header}</div>
        {POSTCRED.map((p, i) =>
          typeof p === "string" ? (
            <p key={i}>{p}</p>
          ) : (
            <p key={i} className="hum">
              {p.hum}
            </p>
          )
        )}
        <div className="postcred__end">{POSTCRED_META.end}</div>
      </div>
    </div>
  );
}

/** CraftView — tabbed wrapper around Foreshadowing / Terminal Vectors. */
export function CraftView() {
  const craftTab = useDc((s) => s.craftTab);
  const setCraftTab = useDc((s) => s.setCraftTab);
  const tabs = [
    { id: "foreshadow", label: "FORESHADOWING" },
    { id: "vectors", label: "TERMINAL VECTORS" },
  ];
  return (
    <TabbedView tabs={tabs} active={craftTab} onChange={setCraftTab}>
      {craftTab === "foreshadow" && <ForeshadowView />}
      {craftTab === "vectors" && <VectorsView />}
    </TabbedView>
  );
}
