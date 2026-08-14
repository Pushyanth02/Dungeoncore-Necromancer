"use client";

import { scrollToTop } from "@/lib/dungeoncore/utils";

/** BackToTop — floating "scroll to top" button (appears after 480px). */
export function BackToTop({ show }: { show: boolean }) {
  return (
    <button
      className={`backtotop${show ? " show" : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 14V4M4 9l5-5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
