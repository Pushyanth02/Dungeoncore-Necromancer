"use client";

import { EASTER_EGGS, VIEW_META } from "@/lib/story-data";
import { SectionHead } from "../SectionHead";

/** EasterEggsView — documents the hidden features with TRY buttons. */
export function EasterEggsView({ onTry }: { onTry: (id: string) => void }) {
  const m = VIEW_META.easter;
  return (
    <div className="view">
      <SectionHead tag={m.tag} title={m.title} sub={m.sub} />
      <div className="rule" />
      <div className="egg-grid">
        {EASTER_EGGS.map((egg) => (
          <div className="egg-card" key={egg.id}>
            <div className="egg-card__head">
              <span className="egg-card__glyph" aria-hidden="true">{egg.glyph}</span>
              <span className="egg-card__name">{egg.name}</span>
            </div>
            <div className="egg-card__section">
              <div className="egg-card__label">HOW TO INVOKE — DESKTOP</div>
              <div className="egg-card__text">{egg.trigger}</div>
            </div>
            <div className="egg-card__section">
              <div className="egg-card__label">HOW TO INVOKE — MOBILE</div>
              <div className="egg-card__text">{egg.mobileTrigger}</div>
            </div>
            <div className="egg-card__section">
              <div className="egg-card__label">EFFECT</div>
              <div className="egg-card__text">{egg.effect}</div>
            </div>
            {egg.id !== "stability" && (
              <button
                className="egg-card__try"
                onClick={() => onTry(egg.id)}
                aria-label={`Try ${egg.name}`}
              >
                ▸ TRY IT NOW
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
