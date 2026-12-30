/**
 * dungeoncore/hooks.ts
 *
 * Reusable React hooks for the Dungeoncore Necromancer UI.
 */
"use client";

import { useEffect, useState } from "react";

/**
 * Trap keyboard Tab focus inside the referenced element while `active`.
 * Used by modal overlays (command palette, settings, drawer).
 */
export function useFocusTrap(
  ref: React.RefObject<HTMLElement | null>,
  active: boolean
): void {
  useEffect(() => {
    if (!active || !ref.current) return;
    const node = ref.current;
    const selector =
      'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

    const previous = document.activeElement;
    node.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = Array.from(
        node.querySelectorAll<HTMLElement>(selector)
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    node.addEventListener("keydown", handleKey);
    return () => {
      node.removeEventListener("keydown", handleKey);
      if (previous instanceof HTMLElement && previous.isConnected && !previous.closest("[inert]")) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [ref, active]);
}

/**
 * Subscribe to a CSS media query. SSR-safe (returns `false` on server).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/**
 * One-shot mount effect: runs `fn` once on mount, returns nothing.
 * Useful for restoring persisted state, parsing hash links, etc.
 */
export function useMount(fn: () => void | (() => void)): void {
  // eslint-disable-next-line react-hooks/exhaustive-deps -- intentionally run once on mount
  useEffect(() => fn(), []);
}
