"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import {
  useDc,
  type FontFamily,
  type LineHeight,
  type ReadingWidth,
  type ReadingSettings,
} from "@/lib/dungeoncore/store";
import { useFocusTrap } from "@/lib/dungeoncore/hooks";

/**
 * SettingsPanel — reading settings popover (font, width, line-height,
 * focus mode). Reads/writes the store directly. The platform ships with a
 * single dark theme, so no theme selector is exposed.
 */
export function SettingsPanel({
  panelRef,
}: {
  panelRef: React.RefObject<HTMLDivElement | null>;
}) {
  const localRef = useRef<HTMLDivElement>(null);
  const ref = panelRef ?? localRef;
  useFocusTrap(ref, true);

  const settings = useDc((s) => s.settings);
  const setSettings = useDc((s) => s.setSettings);
  const focusMode = useDc((s) => s.focusMode);
  const setFocusMode = useDc((s) => s.setFocusMode);
  const onClose = useDc((s) => s.setSettingsOpen);

  const update = (patch: Partial<ReadingSettings>) =>
    setSettings({ ...settings, ...patch });

  return (
    <>
      <div
        className="cmdk-overlay"
        onClick={() => onClose(false)}
        style={{
          alignItems: "flex-start",
          background: "transparent",
          backdropFilter: "none",
          WebkitBackdropFilter: "none",
        }}
      />
      <div
        className="settings-popover"
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Reading settings"
      >
        <div className="settings-popover__head">
          <img
            src={asset("/icon.svg")}
            alt=""
            className="settings-popover__icon"
            width={16}
            height={16}
            aria-hidden="true"
          />
          <span>READING SETTINGS</span>
        </div>
        <div className="settings-popover__body">
          <div className="settings-row">
            <div>
              <div className="settings-row__label">Body Font</div>
              <div className="settings-row__hint">Serif (default) or Mono</div>
            </div>
            <div className="seg" role="group" aria-label="Body font">
              {(["serif", "mono"] as FontFamily[]).map((f) => (
                <button
                  key={f}
                  className={settings.fontFamily === f ? "active" : ""}
                  onClick={() => update({ fontFamily: f })}
                  aria-pressed={settings.fontFamily === f}
                >
                  {f === "serif" ? "Serif" : "Mono"}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-row__label">Reading Width</div>
              <div className="settings-row__hint">Prose column width</div>
            </div>
            <div className="seg" role="group" aria-label="Reading width">
              {(["narrow", "normal", "wide"] as ReadingWidth[]).map((w) => (
                <button
                  key={w}
                  className={settings.readingWidth === w ? "active" : ""}
                  onClick={() => update({ readingWidth: w })}
                  aria-pressed={settings.readingWidth === w}
                >
                  {w === "narrow" ? "Narrow" : w === "normal" ? "Normal" : "Wide"}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-row__label">Line Height</div>
              <div className="settings-row__hint">Prose line spacing</div>
            </div>
            <div className="seg" role="group" aria-label="Line height">
              {(["tight", "normal", "loose"] as LineHeight[]).map((l) => (
                <button
                  key={l}
                  className={settings.lineHeight === l ? "active" : ""}
                  onClick={() => update({ lineHeight: l })}
                  aria-pressed={settings.lineHeight === l}
                >
                  {l === "tight" ? "Tight" : l === "normal" ? "Normal" : "Loose"}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-row__label">Focus Mode</div>
              <div className="settings-row__hint">Hide chrome for reading</div>
            </div>
            <button
              className={`toggle${focusMode ? " toggle--on" : ""}`}
              onClick={() => setFocusMode((v) => !v)}
              aria-pressed={focusMode}
              aria-label="Toggle focus mode"
            />
          </div>
        </div>
      </div>
    </>
  );
}
