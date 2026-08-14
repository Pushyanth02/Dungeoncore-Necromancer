/**
 * dungeoncore/store.ts
 *
 * Central Zustand store for the Dungeoncore Necromancer reading platform.
 *
 * Replaces the original component's ~30 useState calls and ~12 separate
 * localStorage-persistence effects with a single store that:
 *   - centralizes all UI state (no props drilling)
 *   - auto-persists the chosen slice to localStorage
 *   - uses skipHydration to avoid SSR/CSR hydration mismatches
 *     (rehydrated explicitly in <DungeoncoreApp/> on mount; the boot
 *     overlay hides any pre-hydration default state)
 */
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { FONT_SCALE, REALITY_STABILITY } from "@/lib/story-data";
import type { Chapter, SectionId } from "@/lib/story-data";
import { CH } from "@/lib/story-data";

// Re-export SectionId so consumers can import it from the store as before.
export type { SectionId };

export type FontFamily = "serif" | "mono";
export type ReadingWidth = "narrow" | "normal" | "wide";
export type LineHeight = "tight" | "normal" | "loose";
export type Theme = "dark";

export interface ReadingSettings {
  fontFamily: FontFamily;
  readingWidth: ReadingWidth;
  lineHeight: LineHeight;
}

/** All valid section ids — used to sanitize rehydrated persisted state. */
const VALID_SECTIONS: readonly SectionId[] = [
  "overview",
  "manuscript",
  "world",
  "craft",
  "easter",
];

interface DcState {
  /* ---------- persisted ---------- */
  section: SectionId;
  ch: number;
  fontScale: number;
  bookmarks: number[];
  chProgressMap: Record<number, number>;
  readChapters: number[];
  settings: ReadingSettings;
  theme: Theme;

  /* ---------- ephemeral ---------- */
  booted: boolean;
  stability: number;
  flash: boolean;
  mobileOpen: boolean;
  cmdkOpen: boolean;
  progress: number;
  showBackToTop: boolean;
  openArcs: number[];
  openFacs: number[];
  resumeVisible: boolean;
  announce: string;
  settingsOpen: boolean;
  shortcutsOpen: boolean;
  focusMode: boolean;
  cosmicMode: boolean;
  glyphMessage: boolean;
  lullabyText: string;
  eggToast: string;
  worldTab: string;
  craftTab: string;

  /* ---------- actions ---------- */
  setBooted: (v: boolean) => void;
  setSection: (s: SectionId) => void;
  setCh: (i: number) => void;
  setFontScale: (n: number) => void;
  setStability: (n: number | ((p: number) => number)) => void;
  setFlash: (v: boolean) => void;
  setMobileOpen: (v: boolean | ((p: boolean) => boolean)) => void;
  setCmdkOpen: (v: boolean) => void;
  setProgress: (n: number) => void;
  setShowBackToTop: (v: boolean) => void;
  toggleArc: (i: number) => void;
  toggleFac: (i: number) => void;
  ensureArcOpen: (i: number) => void;
  toggleBookmark: (i: number) => void;
  setChProgress: (ch: number, frac: number) => void;
  toggleRead: (i: number) => void;
  setResumeVisible: (v: boolean) => void;
  setAnnounce: (s: string) => void;
  setSettingsOpen: (v: boolean | ((p: boolean) => boolean)) => void;
  setShortcutsOpen: (v: boolean | ((p: boolean) => boolean)) => void;
  setFocusMode: (v: boolean | ((p: boolean) => boolean)) => void;
  setSettings: (s: ReadingSettings) => void;
  setTheme: (t: Theme) => void;
  setCosmicMode: (v: boolean) => void;
  setGlyphMessage: (v: boolean) => void;
  setLullabyText: (s: string) => void;
  setEggToast: (s: string) => void;
  setWorldTab: (s: string) => void;
  setCraftTab: (s: string) => void;

  /* ---------- composite actions ---------- */
  /** Open a chapter: set ch, switch to manuscript, open its arc, close overlays. */
  openChapter: (i: number) => void;
  /** Switch top-level section: close mobile + cmdk. */
  goSection: (s: SectionId) => void;
}

const toggleInArray = (arr: number[], i: number): number[] =>
  arr.includes(i) ? arr.filter((x) => x !== i) : [...arr, i];

export const useDc = create<DcState>()(
  persist(
    (set) => ({
      /* ---------- persisted defaults ---------- */
      section: "overview",
      ch: 0,
      fontScale: FONT_SCALE.initial,
      bookmarks: [],
      chProgressMap: {},
      readChapters: [],
      settings: {
        fontFamily: "serif",
        readingWidth: "normal",
        lineHeight: "normal",
      },
      theme: "dark",

      /* ---------- ephemeral defaults ---------- */
      booted: false,
      stability: REALITY_STABILITY.initial,
      flash: false,
      mobileOpen: false,
      cmdkOpen: false,
      progress: 0,
      showBackToTop: false,
      openArcs: [0],
      openFacs: [0],
      resumeVisible: false,
      announce: "",
      settingsOpen: false,
      shortcutsOpen: false,
      focusMode: false,
      cosmicMode: false,
      glyphMessage: false,
      lullabyText: "",
      eggToast: "",
      worldTab: "chrono",
      craftTab: "foreshadow",

      /* ---------- primitive setters ---------- */
      setBooted: (v) => set({ booted: v }),
      setSection: (s) => set({ section: s }),
      setCh: (i) =>
        set({ ch: Math.max(0, Math.min(CH.length - 1, i)) }),
      setFontScale: (n) =>
        set({
          fontScale: Math.max(
            FONT_SCALE.min,
            Math.min(FONT_SCALE.max, +n.toFixed(2))
          ),
        }),
      setStability: (n) =>
        set((s) => ({
          stability:
            typeof n === "function"
              ? Math.max(0, Math.min(100, n(s.stability)))
              : Math.max(0, Math.min(100, n)),
        })),
      setFlash: (v) => set({ flash: v }),
      setMobileOpen: (v) =>
        set((s) => ({ mobileOpen: typeof v === "function" ? v(s.mobileOpen) : v })),
      setCmdkOpen: (v) => set({ cmdkOpen: v }),
      setProgress: (n) => set({ progress: n }),
      setShowBackToTop: (v) => set({ showBackToTop: v }),
      toggleArc: (i) => set((s) => ({ openArcs: toggleInArray(s.openArcs, i) })),
      toggleFac: (i) => set((s) => ({ openFacs: toggleInArray(s.openFacs, i) })),
      ensureArcOpen: (i) =>
        set((s) => ({
          openArcs: s.openArcs.includes(i) ? s.openArcs : [...s.openArcs, i],
        })),
      toggleBookmark: (i) =>
        set((s) => ({ bookmarks: toggleInArray(s.bookmarks, i) })),
      setChProgress: (ch, frac) =>
        set((s) => ({
          chProgressMap:
            s.chProgressMap[ch] === frac
              ? s.chProgressMap
              : { ...s.chProgressMap, [ch]: frac },
        })),
      toggleRead: (i) =>
        set((s) => ({ readChapters: toggleInArray(s.readChapters, i) })),
      setResumeVisible: (v) => set({ resumeVisible: v }),
      setAnnounce: (s) => set({ announce: s }),
      setSettingsOpen: (v) =>
        set((s) => ({
          settingsOpen: typeof v === "function" ? v(s.settingsOpen) : v,
        })),
      setShortcutsOpen: (v) =>
        set((s) => ({
          shortcutsOpen: typeof v === "function" ? v(s.shortcutsOpen) : v,
        })),
      setFocusMode: (v) =>
        set((s) => ({
          focusMode: typeof v === "function" ? v(s.focusMode) : v,
        })),
      setSettings: (settings) => set({ settings }),
      setTheme: (theme) => set({ theme }),
      setCosmicMode: (v) => set({ cosmicMode: v }),
      setGlyphMessage: (v) => set({ glyphMessage: v }),
      setLullabyText: (s) => set({ lullabyText: s }),
      setEggToast: (s) => set({ eggToast: s }),
      setWorldTab: (s) => set({ worldTab: s }),
      setCraftTab: (s) => set({ craftTab: s }),

      /* ---------- composite actions ---------- */
      openChapter: (i) =>
        set((s) => {
          const ai = CH[i]?.arc ?? 0;
          return {
            ch: i,
            section: "manuscript",
            openArcs: s.openArcs.includes(ai)
              ? s.openArcs
              : [...s.openArcs, ai],
            mobileOpen: false,
            cmdkOpen: false,
            resumeVisible: false,
          };
        }),
      goSection: (s2) =>
        set({ section: s2, mobileOpen: false, cmdkOpen: false }),
    }),
    {
      name: "dungeoncore-store",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Only persist this slice; the rest is ephemeral UI state.
      partialize: (s) => ({
        section: s.section,
        ch: s.ch,
        fontScale: s.fontScale,
        bookmarks: s.bookmarks,
        chProgressMap: s.chProgressMap,
        readChapters: s.readChapters,
        settings: s.settings,
        theme: s.theme,
      }),
      // Sanitize rehydrated values (mirrors the original's defensive parsing).
      merge: (persisted, current) => {
        const p = (persisted as Partial<DcState>) ?? {};
        return {
          ...current,
          ...p,
          section:
            typeof p.section === "string" &&
            (VALID_SECTIONS as readonly string[]).includes(p.section)
              ? (p.section as SectionId)
              : current.section,
          ch:
            typeof p.ch === "number"
              ? Math.max(0, Math.min(CH.length - 1, p.ch))
              : current.ch,
          fontScale:
            typeof p.fontScale === "number"
              ? Math.max(
                  FONT_SCALE.min,
                  Math.min(FONT_SCALE.max, p.fontScale)
                )
              : current.fontScale,
          bookmarks: Array.isArray(p.bookmarks)
            ? p.bookmarks.filter(
                (x): x is number =>
                  typeof x === "number" && x >= 0 && x < CH.length
              )
            : current.bookmarks,
          chProgressMap:
            p.chProgressMap && typeof p.chProgressMap === "object"
              ? (p.chProgressMap as Record<number, number>)
              : current.chProgressMap,
          readChapters: Array.isArray(p.readChapters)
            ? p.readChapters.filter(
                (x): x is number =>
                  typeof x === "number" && x >= 0 && x < CH.length
              )
            : current.readChapters,
          settings: p.settings
            ? {
                fontFamily: p.settings.fontFamily === "mono" ? "mono" : "serif",
                readingWidth: ["narrow", "normal", "wide"].includes(
                  p.settings.readingWidth
                )
                  ? p.settings.readingWidth
                  : "normal",
                lineHeight: ["tight", "normal", "loose"].includes(
                  p.settings.lineHeight
                )
                  ? p.settings.lineHeight
                  : "normal",
              }
            : current.settings,
          // Dark is the only theme; coerce any legacy persisted value to dark.
          theme: "dark",
        };
      },
      // Avoid SSR/CSR hydration mismatch: rehydrate explicitly on mount.
      skipHydration: true,
    }
  )
);

/** Convenience: is chapter index `i` in the read set? */
export const selectIsRead = (i: number) => (s: DcState) =>
  s.readChapters.includes(i);

/** Convenience: is chapter index `i` bookmarked? */
export const selectIsBookmarked = (i: number) => (s: DcState) =>
  s.bookmarks.includes(i);

/** Convenience: reading progress fraction for chapter `i` (0 if unset). */
export const selectChProgress = (i: number) => (s: DcState) =>
  s.chProgressMap[i] ?? 0;

/** Type helper for chapter data lookups. */
export const chapterAt = (i: number): Chapter =>
  CH[Math.max(0, Math.min(CH.length - 1, i))];
