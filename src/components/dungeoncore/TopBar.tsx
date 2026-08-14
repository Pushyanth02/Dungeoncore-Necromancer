"use client";

import { asset } from "@/lib/asset";
import { useDc } from "@/lib/dungeoncore/store";
import { BRAND, REALITY_STABILITY, VIEW_META } from "@/lib/story-data";

/**
 * TopBar — fixed application header.
 * Reads directly from the store (no props drilling).
 */
export function TopBar({
  menuBtnRef,
  onGlyphClick,
}: {
  menuBtnRef: React.RefObject<HTMLButtonElement | null>;
  onGlyphClick: () => void;
}) {
  const stability = useDc((s) => s.stability);
  const flash = useDc((s) => s.flash);
  const fontScale = useDc((s) => s.fontScale);
  const progress = useDc((s) => s.progress);
  const section = useDc((s) => s.section);
  const onFont = useDc((s) => s.setFontScale);
  const onMenu = useDc((s) => s.setMobileOpen);
  const setCmdkOpen = useDc((s) => s.setCmdkOpen);
  const setSettingsOpen = useDc((s) => s.setSettingsOpen);
  const setShortcutsOpen = useDc((s) => s.setShortcutsOpen);

  const meta = VIEW_META[section];
  const tagPart = meta?.tag ? meta.tag.split("//")[0].trim() : null;
  const stabilityTier =
    stability > 66 ? "high" : stability > 33 ? "mid" : stability > 10 ? "low" : "critical";
  const stabilityColor =
    stability > 66 ? "var(--success)" : stability > 33 ? "var(--gold)" : "var(--warn)";

  return (
    <header className="topbar">
      <div className="brand">
        <button
          className="menubtn"
          onClick={() => onMenu((v) => !v)}
          aria-label="Toggle navigation menu"
          ref={menuBtnRef}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <div
          className="glyph"
          role="button"
          tabIndex={0}
          aria-label="Dungeoncore Core Emblem"
          title="Dungeoncore Core Emblem"
          onClick={onGlyphClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onGlyphClick();
            }
          }}
          style={{ cursor: "pointer" }}
        >
          <img
            src={asset("/icon.svg")}
            alt=""
            className="glyph__icon"
            width={30}
            height={30}
            aria-hidden="true"
          />
        </div>
        <div className="brand__text">
          <span className="brand__title">{BRAND.title}</span>
          <span className="brand__sub">{BRAND.subtitle}</span>
          {tagPart && (
            <span className="brand__section" aria-hidden="true">
              {tagPart}
            </span>
          )}
        </div>
      </div>
      <div className="topbar__right">
        <div
          className="stability"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          aria-label={`${REALITY_STABILITY.label} ${stability.toFixed(1)} percent`}
        >
          <span className="stability__label">{REALITY_STABILITY.label}</span>
          <span
            className={`stability__value${flash ? " flash" : ""} stability__value--${stabilityTier}`}
          >
            {stability.toFixed(1)}%
          </span>
          <div className="stability__bar" aria-hidden="true">
            <div
              className="stability__bar-fill"
              style={{ width: `${stability}%`, background: stabilityColor }}
            />
          </div>
        </div>
        <button
          className="cmdk-trigger"
          onClick={() => setCmdkOpen(true)}
          aria-label="Search the archive"
          title="Search the archive (⌘K)"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="lbl">SEARCH</span>
          <span className="kbd">⌘K</span>
        </button>
        <button
          className="cmdk-trigger"
          onClick={() => setSettingsOpen(true)}
          aria-label="Open reading settings"
          title="Reading settings (⌘.)"
          style={{ width: "36px", justifyContent: "center" }}
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 5.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>
        <button
          className="cmdk-trigger"
          onClick={() => setShortcutsOpen(true)}
          aria-label="Show keyboard shortcuts"
          title="Keyboard shortcuts (?)"
          style={{ width: "36px", justifyContent: "center" }}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M5 7.5h.01M7.5 7.5h.01M10 7.5h.01M5 9.5h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>
        <div className="fontctrl" aria-label="Text size controls">
          <button
            onClick={() => onFont(fontScale - 0.1)}
            aria-label="Decrease text size"
            title="Decrease text size"
          >
            A−
          </button>
          <span className="fontctrl__val" aria-hidden="true" title={`Text size: ${fontScale.toFixed(1)}×`}>
            {fontScale.toFixed(1)}
          </span>
          <button
            onClick={() => onFont(fontScale + 0.1)}
            aria-label="Increase text size"
            title="Increase text size"
          >
            A+
          </button>
        </div>
      </div>
      <div className="scrollprogress" aria-hidden="true">
        <div
          className="scrollprogress__bar"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </header>
  );
}
