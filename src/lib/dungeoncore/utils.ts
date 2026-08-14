/**
 * dungeoncore/utils.ts
 *
 * Pure helpers shared across the Dungeoncore Necromancer UI.
 * No React, no side effects beyond the optional vibration/scroll ones.
 */

/** Zero-pad a number to 2 digits (chapter numbers, etc.). */
export const pad = (n: number): string => String(n).padStart(2, "0");

/** Whether the user has requested reduced motion. SSR-safe. */
export const prefersReduced = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Whether the current device reports touch support. SSR-safe. */
export const isTouch = (): boolean =>
  typeof window !== "undefined" && "ontouchstart" in window;

/** Vibrate the device if the Vibration API is available. Never throws. */
export const vibrate = (ms: number): void => {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(ms);
    } catch {
      /* ignore */
    }
  }
};

/** Smooth-scroll to top, honoring reduced-motion. SSR-safe. */
export const scrollToTop = (): void => {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
};

/**
 * Fuzzy match: subsequence matcher with a substring bonus.
 * Empty query matches everything.
 */
export function fuzzy(query: string, text: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return true;
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}
