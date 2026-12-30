"use client";

import {
  ANT,
  ARCS,
  CH,
  CHRONO,
  CHRONO_HERO,
  FAC,
  IMG,
  VIEW_META,
} from "@/lib/story-data";
import { useDc } from "@/lib/dungeoncore/store";
import { pad } from "@/lib/dungeoncore/utils";
import { SectionHead } from "../SectionHead";
import { SpoilerBanner } from "../SpoilerBanner";
import { FadeImg } from "../FadeImg";
import { TabbedView } from "../TabbedView";

/** ArcMapView — seven-arc spine with expandable chapter lists. */
export function ArcMapView() {
  const openArcs = useDc((s) => s.openArcs);
  const toggleArc = useDc((s) => s.toggleArc);
  const openChapter = useDc((s) => s.openChapter);
  const m = VIEW_META.arcmap;
  return (
    <div className="view">
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      {ARCS.map((arc, ai) => {
        const open = openArcs.includes(ai);
        const chapters = CH.map((c, idx) => ({ c, idx })).filter(
          ({ c }) => c.arc === ai
        );
        return (
          <div className={`arcblock${open ? " open" : ""}`} key={ai}>
            <button
              className="arcblock__head"
              onClick={() => toggleArc(ai)}
              aria-expanded={open}
            >
              <span className="arcblock__num">{arc.n}</span>
              <span className="arcblock__main">
                <span className="arcblock__title">{arc.t}</span>
                <span className="arcblock__range">{arc.s}</span>
              </span>
              <span className="arcblock__caret" aria-hidden="true">▸</span>
            </button>
            <div className="arcblock__body">
              <p className="arcblock__desc">{arc.d}</p>
              {chapters.map(({ c, idx }) => (
                <button
                  className="arcrow"
                  key={c.n}
                  onClick={() => openChapter(idx)}
                >
                  <span className="arcrow__num">{pad(c.n)}</span>
                  <span className="arcrow__title">{c.title}</span>
                  <span className={`arcrow__meta${c.boss ? " boss" : ""}`}>
                    {c.boss ? "◆ BOSS" : c.mode === "prose" ? "PROSE" : "TREAT"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** ChronoView — chronology-of-the-bleed timeline. */
export function ChronoView() {
  const m = VIEW_META.chrono;
  return (
    <div className="view">
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      <div className="chrono__hero">
        <FadeImg
          src={IMG[CHRONO_HERO.img as keyof typeof IMG]}
          alt="Chronite — the living tissue of time, a crystalline substance threaded with temporal fracture lines."
          loading="lazy"
        />
        <div className="ov">
          <div className="tag">{CHRONO_HERO.tag}</div>
          <div className="blurb">{CHRONO_HERO.blurb}</div>
        </div>
      </div>
      <div className="timeline">
        {CHRONO.map((era, ei) => (
          <div key={ei}>
            <div className="era">
              {era.era}
              <span className="era__sub">{era.sub}</span>
              {era.vector && <span className="era__vector">→ {era.vector}</span>}
            </div>
            {era.evts.map((e, i) => (
              <div id={`event-${ei}-${i}`} tabIndex={-1} className={`evt${e.key ? " evt--key" : ""}`} key={i}>
                <div className="evt__year">{e.y}</div>
                <div className="evt__title">{e.t}</div>
                <div className="evt__desc">{e.d}</div>
                {e.echo && (
                  <div className="evt__echo">
                    <span className="evt__echo-label">Echo</span> {e.echo}
                  </div>
                )}
                {e.foreshadow && (
                  <div className="evt__echo evt__echo--fs">
                    <span className="evt__echo-label">Foreshadow</span> {e.foreshadow}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** FactionsView — eight-faction codex with expandable rows. */
export function FactionsView() {
  const openFacs = useDc((s) => s.openFacs);
  const toggleFac = useDc((s) => s.toggleFac);
  const m = VIEW_META.factions;
  return (
    <div className="view">
      <SpoilerBanner text={m.spoilerBanner!} />
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      <div className="factions">
        {FAC.map((f, fi) => {
          const open = openFacs.includes(fi);
          return (
            <div className={`fac${open ? " open" : ""}`} key={fi}>
              <button
                id={`faction-${fi}`} className="fac__head"
                onClick={() => toggleFac(fi)}
                aria-expanded={open}
              >
                <span>
                  <span className="fac__name">{f.n}</span>
                  <div className="fac__motto">{f.p}</div>
                </span>
                <span className="fac__caret" aria-hidden="true">▸</span>
              </button>
              <div className="fac__body">
                {f.rows.map((r, i) => (
                  <div className="fac__row" key={i}>
                    <div className="fac__key">{r[0]}</div>
                    <div
                      className="fac__val"
                      dangerouslySetInnerHTML={{ __html: r[1] }}
                    />
                  </div>
                ))}
                <div className="fac__rel">
                  {f.rel.map((r, i) => (
                    <div className="fac__relcell" key={i}>
                      <div className="fac__relkey">{r[0]}</div>
                      <div className="fac__relval">{r[1]}</div>
                    </div>
                  ))}
                </div>
                {(f.echo || f.vector) && (
                  <div className="fac__echo">
                    {f.echo && (
                      <div className="fac__echo-row">
                        <span className="fac__echo-label">Echo</span> {f.echo}
                      </div>
                    )}
                    {f.vector && (
                      <div className="fac__echo-row fac__echo-row--vec">
                        <span className="fac__echo-label">Vector</span> → {f.vector}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** AntagView — antagonist dossiers (no purely evil villains). */
export function AntagView() {
  const m = VIEW_META.antag;
  return (
    <div className="view">
      <SpoilerBanner text={m.spoilerBanner!} />
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      {ANT.map((a, i) => (
        <div id={`antagonist-${i}`} tabIndex={-1} className="ant" key={i}>
          <div className="ant__name">{a.n}</div>
          <div className="ant__ep">{a.ep}</div>
          <div className="ant__ill">{a.ill}</div>
          <div className="ant__twist">
            <div className="k">THE DATA TWIST</div>
            <p>{a.twist}</p>
          </div>
          <div
            className="ant__hum"
            dangerouslySetInnerHTML={{ __html: a.hum }}
          />
          {(a.echo || a.foreshadow) && (
            <div className="ant__echo">
              {a.echo && (
                <div className="ant__echo-row">
                  <span className="ant__echo-label">Echo</span> {a.echo}
                </div>
              )}
              {a.foreshadow && (
                <div className="ant__echo-row ant__echo-row--fs">
                  <span className="ant__echo-label">Foreshadow</span> {a.foreshadow}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** WorldView — tabbed wrapper around Chronology / Factions / Antagonists. */
export function WorldView() {
  const worldTab = useDc((s) => s.worldTab);
  const setWorldTab = useDc((s) => s.setWorldTab);
  const tabs = [
    { id: "chrono", label: "CHRONOLOGY" },
    { id: "factions", label: "FACTIONS" },
    { id: "antag", label: "ANTAGONISTS" },
  ];
  return (
    <TabbedView tabs={tabs} active={worldTab} onChange={setWorldTab}>
      {worldTab === "chrono" && <ChronoView />}
      {worldTab === "factions" && <FactionsView />}
      {worldTab === "antag" && <AntagView />}
    </TabbedView>
  );
}
