"use client";

import type { ReactNode } from "react";

/**
 * TabbedView — shared tab strip + panel wrapper used by WorldView and CraftView.
 */
export function TabbedView({
  tabs,
  active,
  onChange,
  children,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="tabbed-view">
      <div className="tabbar" role="tablist" aria-label="Archive topics">
        {tabs.map((t,i) => (
          <button
            key={t.id}
            className={`tabbtn${active === t.id ? " active" : ""}`}
            onClick={() => onChange(t.id)}
            role="tab"
            id={`tab-${t.id}`}
            aria-controls="archive-content"
            tabIndex={active === t.id ? 0 : -1}
            onKeyDown={event => {
              const next = { ArrowRight: (i+1)%tabs.length, ArrowLeft: (i+tabs.length-1)%tabs.length, Home: 0, End: tabs.length-1 }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              onChange(tabs[next].id);
              document.getElementById("tab-" + tabs[next].id)?.focus();
            }}
            aria-selected={active === t.id}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="tabbody" role="tabpanel" id="archive-content" aria-labelledby={`tab-${active}`}>{children}</div>
    </div>
  );
}
