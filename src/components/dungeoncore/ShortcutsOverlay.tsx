"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import { useDc } from "@/lib/dungeoncore/store";
import { useFocusTrap } from "@/lib/dungeoncore/hooks";

const SHORTCUTS: { desc: string; keys: string[] }[] = [
  { desc: "Search the archive", keys: ["⌘", "K"] },
  { desc: "Open reading settings", keys: ["⌘", "."] },
  { desc: "Toggle focus mode", keys: ["F"] },
  { desc: "Previous chapter (in manuscript)", keys: ["←"] },
  { desc: "Next chapter (in manuscript)", keys: ["→"] },
  { desc: "Close overlay / drawer", keys: ["Esc"] },
  { desc: "Show this help", keys: ["?"] },
];

/** ShortcutsOverlay — the "?" keyboard-shortcuts help panel. */
export function ShortcutsOverlay() {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, true);
  const setShortcutsOpen = useDc((s) => s.setShortcutsOpen);
  const handleClose = () => setShortcutsOpen(false);

  return (
    <div
      className="shortcuts-overlay"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
    >
      <div className="shortcuts-panel" ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <div className="shortcuts-panel__head">
          <div style={{ display: "flex", alignItems: "center", gap: "var(--sp-2)" }}>
            <img
              src={asset("/icon.svg")}
              alt=""
              width={16}
              height={16}
              style={{ borderRadius: "3px", flexShrink: 0 }}
              aria-hidden="true"
            />
            <span className="shortcuts-panel__title">KEYBOARD SHORTCUTS</span>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close shortcuts"
            style={{
              background: "transparent",
              border: "1px solid var(--border-bright)",
              color: "var(--ink)",
              borderRadius: "var(--r-sm)",
              cursor: "pointer",
              padding: "4px 8px",
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
            }}
          >
            Esc
          </button>
        </div>
        <div className="shortcuts-panel__body">
          {SHORTCUTS.map((s, i) => (
            <div className="shortcut-row" key={i}>
              <span className="shortcut-row__desc">{s.desc}</span>
              <span className="shortcut-row__keys">
                {s.keys.map((k, j) => (
                  <span className="shortcut-row__key" key={j}>{k}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
        <div className="shortcuts-panel__foot">PRESS ? ANYTIME TO OPEN THIS PANEL</div>
      </div>
    </div>
  );
}
