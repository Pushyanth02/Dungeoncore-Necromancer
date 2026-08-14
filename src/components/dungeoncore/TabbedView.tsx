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
      <div className="tabbar" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`tabbtn${active === t.id ? " active" : ""}`}
            onClick={() => onChange(t.id)}
            role="tab"
            aria-selected={active === t.id}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="tabbody" role="tabpanel">{children}</div>
    </div>
  );
}
