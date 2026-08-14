"use client";

import { asset } from "@/lib/asset";
import { useDc } from "@/lib/dungeoncore/store";

/**
 * EasterOverlays — the four hidden-feature reveal layers:
 *   - cosmic mode (full-screen starfield, Konami or TRY button)
 *   - glyph message (7 clicks on the top-bar glyph)
 *   - lullaby whisper (typing LULLABY)
 *   - egg toast (transient hint for any egg)
 */
export function EasterOverlays() {
  const cosmicMode = useDc((s) => s.cosmicMode);
  const setCosmicMode = useDc((s) => s.setCosmicMode);
  const glyphMessage = useDc((s) => s.glyphMessage);
  const setGlyphMessage = useDc((s) => s.setGlyphMessage);
  const lullabyText = useDc((s) => s.lullabyText);
  const eggToast = useDc((s) => s.eggToast);

  return (
    <>
      {cosmicMode && (
        <div
          className="cosmic-overlay active"
          onClick={() => setCosmicMode(false)}
          role="dialog"
          aria-label="Cosmic mode — click or press Escape to exit"
        >
          <div className="cosmic-overlay__stars" aria-hidden="true" />
          <div className="cosmic-overlay__text">
            {"THE LOOP HUMS ON."}
            <br />
            {"27,073 CYCLES."}
            <br />
            {"AND STILL, THE SONG."}
          </div>
          <div className="cosmic-overlay__hint">CLICK OR PRESS ESC TO RETURN</div>
        </div>
      )}
      {glyphMessage && (
        <div className="glyph-message show" role="dialog" aria-label="Hidden message">
          <div className="glyph-message__emblem" aria-hidden="true">
            <img
              src={asset("/icon.svg")}
              alt=""
              className="glyph-message__icon"
              width={56}
              height={56}
            />
          </div>
          <div className="glyph-message__title">THE CORE REMEMBERS</div>
          <div className="glyph-message__body">
            You have pressed the heart seven times. It knows your shape now. It has known it, perhaps, for twenty-seven thousand and seventy-two cycles. The dark does not forget the hands that touch it.
          </div>
          <button className="glyph-message__close" onClick={() => setGlyphMessage(false)}>
            RETURN
          </button>
        </div>
      )}
      {lullabyText && (
        <div className="lullaby-whisper show" aria-live="polite">
          {lullabyText}
        </div>
      )}
      {eggToast && (
        <div className="egg-toast show" aria-live="polite">
          {eggToast}
        </div>
      )}
    </>
  );
}
