"use client";

import { useCallback, useEffect, useRef } from "react";
import { CH, FONT_SCALE, FOOTER, REALITY_STABILITY, VIEW_META } from "@/lib/story-data";
import { useDc } from "@/lib/dungeoncore/store";
import { useFocusTrap } from "@/lib/dungeoncore/hooks";
import { isTouch, scrollToTop, vibrate } from "@/lib/dungeoncore/utils";

import { Boot } from "@/components/dungeoncore/Boot";
import { TopBar } from "@/components/dungeoncore/TopBar";
import { Sidebar } from "@/components/dungeoncore/Sidebar";
import { SettingsPanel } from "@/components/dungeoncore/SettingsPanel";
import { ShortcutsOverlay } from "@/components/dungeoncore/ShortcutsOverlay";
import { CommandPalette } from "@/components/dungeoncore/CommandPalette";
import { MusicPlayer } from "@/components/dungeoncore/MusicPlayer";
import { BackToTop } from "@/components/dungeoncore/BackToTop";
import { EasterOverlays } from "@/components/dungeoncore/EasterOverlays";

import { OverviewView } from "@/components/dungeoncore/views/OverviewView";
import { ManuscriptView } from "@/components/dungeoncore/views/ManuscriptView";
import { WorldView } from "@/components/dungeoncore/views/WorldView";
import { CraftView } from "@/components/dungeoncore/views/CraftView";
import { EasterEggsView } from "@/components/dungeoncore/views/EasterEggsView";

/**
 * DungeoncoreApp — the reading platform root.
 *
 * State lives in the Zustand store (`useDc`); this component owns only the
 * cross-cutting effects (persistence rehydration, theme application, keyboard
 * shortcuts, scroll progress, easter-egg sequencers, swipe gestures) and the
 * few DOM refs needed for focus management.
 */
function DungeoncoreApp() {
  /* ---------------- store subscriptions ---------------- */
  const booted = useDc((s) => s.booted);
  const setBooted = useDc((s) => s.setBooted);
  const section = useDc((s) => s.section);
  const ch = useDc((s) => s.ch);
  const theme = useDc((s) => s.theme);
  const settings = useDc((s) => s.settings);
  const fontScale = useDc((s) => s.fontScale);
  const stability = useDc((s) => s.stability);
  const mobileOpen = useDc((s) => s.mobileOpen);
  const cmdkOpen = useDc((s) => s.cmdkOpen);
  const settingsOpen = useDc((s) => s.settingsOpen);
  const shortcutsOpen = useDc((s) => s.shortcutsOpen);
  const focusMode = useDc((s) => s.focusMode);
  const cosmicMode = useDc((s) => s.cosmicMode);
  const chProgressMap = useDc((s) => s.chProgressMap);
  const setStability = useDc((s) => s.setStability);
  const setFlash = useDc((s) => s.setFlash);
  const setProgress = useDc((s) => s.setProgress);
  const setShowBackToTop = useDc((s) => s.setShowBackToTop);
  const setMobileOpen = useDc((s) => s.setMobileOpen);
  const setCmdkOpen = useDc((s) => s.setCmdkOpen);
  const setSettingsOpen = useDc((s) => s.setSettingsOpen);
  const setShortcutsOpen = useDc((s) => s.setShortcutsOpen);
  const setFocusMode = useDc((s) => s.setFocusMode);
  const setCosmicMode = useDc((s) => s.setCosmicMode);
  const setGlyphMessage = useDc((s) => s.setGlyphMessage);
  const setLullabyText = useDc((s) => s.setLullabyText);
  const setEggToast = useDc((s) => s.setEggToast);
  const setCh = useDc((s) => s.setCh);
  const setSection = useDc((s) => s.setSection);
  const ensureArcOpen = useDc((s) => s.ensureArcOpen);
  const setResumeVisible = useDc((s) => s.setResumeVisible);
  const setAnnounce = useDc((s) => s.setAnnounce);
  const setChProgress = useDc((s) => s.setChProgress);
  const eggToast = useDc((s) => s.eggToast);

  /* ---------------- refs ---------------- */
  const sidebarRef = useRef<HTMLElement>(null);
  const activeChRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const settingsPanelRef = useRef<HTMLDivElement>(null);

  /* =========================================================
     1. Rehydrate persisted store on mount (zustand persist w/ skipHydration)
  ========================================================= */
  useEffect(() => {
    useDc.persist.rehydrate();
  }, []);

  /* =========================================================
     2. Parse #ch=NN hash on mount → jump to chapter
  ========================================================= */
  useEffect(() => {
    const hash = window.location.hash;
    const match = hash.match(/^#ch=(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      const idx = n - 1;
      if (idx >= 0 && idx < CH.length) {
        setCh(idx);
        setSection("manuscript");
        ensureArcOpen(CH[idx].arc);
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
  }, [setCh, setSection, ensureArcOpen]);

  /* =========================================================
     3. Theme → apply to <html>
  ========================================================= */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  /* =========================================================
     4. Font scale → CSS var
  ========================================================= */
  useEffect(() => {
    document.documentElement.style.setProperty(
      FONT_SCALE.cssVar,
      String(fontScale)
    );
  }, [fontScale]);

  /* =========================================================
     5. Reading settings → global CSS vars + data-font attribute
  ========================================================= */
  useEffect(() => {
    document.documentElement.setAttribute("data-font", settings.fontFamily);
    const widthMap = { narrow: "56ch", normal: "68ch", wide: "82ch" };
    const lhMap = { tight: "1.65", normal: "1.8", loose: "2.0" };
    document.documentElement.style.setProperty(
      "--reading-width",
      widthMap[settings.readingWidth]
    );
    document.documentElement.style.setProperty(
      "--reading-lh",
      lhMap[settings.lineHeight]
    );
  }, [settings]);

  /* =========================================================
     6. Reality stability: decays 100% → 0% across 63 chapters,
        with atmospheric flutter. Flashes red when crossing 10%.
  ========================================================= */
  const stabilityBase = 100 * (1 - ch / (CH.length - 1));
  useEffect(() => {
    setStability(stabilityBase);
    const tick = () => {
      setStability((prev) => {
        const flutter = (Math.random() - 0.5) * 0.6;
        const target = stabilityBase + flutter;
        const next = Math.max(0, Math.min(100, target));
        if (prev > 10 && next <= 10 && flutter < 0) {
          setFlash(true);
          window.setTimeout(() => setFlash(false), 500);
        }
        return next;
      });
    };
    const id = window.setInterval(tick, REALITY_STABILITY.intervalMs);
    return () => window.clearInterval(id);
  }, [stabilityBase, setStability, setFlash]);

  /* =========================================================
     7. Per-view scroll memory (save/restore on section switch)
  ========================================================= */
  const scrollMemoryRef = useRef<Record<string, number>>({});
  const prevSectionRef = useRef<string>(section);
  useEffect(() => {
    if (prevSectionRef.current !== section) {
      scrollMemoryRef.current[prevSectionRef.current] = window.scrollY;
      prevSectionRef.current = section;
      const saved = scrollMemoryRef.current[section];
      if (saved !== undefined && saved > 0) {
        window.scrollTo(0, saved);
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [section]);

  /* =========================================================
     7b. Scroll to top on chapter change
     Covers ALL navigation paths: sidebar click, ChapterNav
     prev/next, keyboard arrows, swipe gestures, command palette,
     and deep-link hash jumps. Without this, navigating to the
     next chapter via the ChapterNav buttons keeps the reader at
     the bottom of the page instead of opening at the start.
  ========================================================= */
  const prevChRef = useRef<number>(ch);
  useEffect(() => {
    if (prevChRef.current !== ch) {
      prevChRef.current = ch;
      // Use an instant jump (not smooth) so the new chapter opens
      // at the top immediately, regardless of the previous scroll position.
      window.scrollTo(0, 0);
    }
  }, [ch]);

  /* =========================================================
     8. Scroll progress + back-to-top + per-chapter progress
  ========================================================= */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const frac = h > 0 ? window.scrollY / h : 0;
        setProgress(frac);
        setShowBackToTop(window.scrollY > 480);
        if (section === "manuscript" && frac <= 0.999) {
          setChProgress(ch, frac);
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [section, ch, setProgress, setShowBackToTop, setChProgress]);

  /* =========================================================
     9. Focus trap on mobile drawer
  ========================================================= */
  useFocusTrap(sidebarRef, mobileOpen);

  /* =========================================================
     10. Body scroll lock + focus management for drawer
  ========================================================= */
  const drawerWasOpenRef = useRef(false);
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add("no-scroll");
      drawerWasOpenRef.current = true;
      const t = window.setTimeout(() => {
        const first = sidebarRef.current?.querySelector<HTMLElement>(
          "button, a, [tabindex]"
        );
        first?.focus();
      }, 50);
      return () => {
        window.clearTimeout(t);
        document.body.classList.remove("no-scroll");
      };
    }
    document.body.classList.remove("no-scroll");
    if (drawerWasOpenRef.current) {
      drawerWasOpenRef.current = false;
      const t = window.setTimeout(() => menuBtnRef.current?.focus(), 0);
      return () => window.clearTimeout(t);
    }
  }, [mobileOpen]);

  /* =========================================================
     11. Body scroll lock for overlays (cmdk / settings / shortcuts)
  ========================================================= */
  useEffect(() => {
    if (cmdkOpen || settingsOpen || shortcutsOpen) {
      document.body.classList.add("no-scroll");
      return () => document.body.classList.remove("no-scroll");
    }
  }, [cmdkOpen, settingsOpen, shortcutsOpen]);

  /* =========================================================
     12. Global keyboard shortcuts
  ========================================================= */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen(!cmdkOpen);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === ".") {
        e.preventDefault();
        setSettingsOpen(!settingsOpen);
        return;
      }
      if (e.key === "Escape") {
        if (shortcutsOpen) setShortcutsOpen(false);
        else if (settingsOpen) setSettingsOpen(false);
        else if (cmdkOpen) setCmdkOpen(false);
        else if (focusMode) setFocusMode(false);
        else setMobileOpen(false);
      }
      if (inInput) return;
      if (e.key === "?" && !cmdkOpen && !settingsOpen) {
        e.preventDefault();
        setShortcutsOpen(!shortcutsOpen);
        return;
      }
      if (
        e.key.toLowerCase() === "f" &&
        !cmdkOpen &&
        !settingsOpen &&
        !shortcutsOpen
      ) {
        e.preventDefault();
        setFocusMode(!focusMode);
        return;
      }
      if (!cmdkOpen && !settingsOpen && !shortcutsOpen && section === "manuscript") {
        if (e.key === "ArrowLeft" && ch > 0) {
          setCh(ch - 1);
          scrollToTop();
        } else if (e.key === "ArrowRight" && ch < CH.length - 1) {
          setCh(ch + 1);
          scrollToTop();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    section,
    ch,
    cmdkOpen,
    settingsOpen,
    shortcutsOpen,
    focusMode,
    setCmdkOpen,
    setSettingsOpen,
    setShortcutsOpen,
    setFocusMode,
    setMobileOpen,
    setCh,
  ]);

  /* =========================================================
     13. Easter eggs: Konami code + "lullaby" typing
  ========================================================= */
  useEffect(() => {
    const KONAMI = [
      "ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft",
      "ArrowRight","ArrowLeft","ArrowRight","b","a",
    ];
    const LULLABY = "lullaby";
    let kBuf: string[] = [];
    let lBuf = "";
    const onKey = (e: KeyboardEvent) => {
      kBuf = [...kBuf, e.key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => kBuf[i] === k)) {
        kBuf = [];
        setCosmicMode(true);
        setEggToast("◆ COSMIC MODE UNLOCKED — press Esc to return");
        vibrate(30);
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        lBuf = (lBuf + e.key.toLowerCase()).slice(-LULLABY.length);
        if (lBuf === LULLABY) {
          lBuf = "";
          setLullabyText(
            "…the song does not come closer. it never comes closer. but it does not stop, either…"
          );
          setEggToast("♪ a lullaby stirs in the deep");
          window.setTimeout(() => setLullabyText(""), 6000);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCosmicMode, setEggToast, setLullabyText]);

  /* =========================================================
     14. Glyph click counter — 7 clicks reveals a hidden message
  ========================================================= */
  const glyphClicksRef = useRef(0);
  const onGlyphClick = useCallback(() => {
    glyphClicksRef.current += 1;
    if (glyphClicksRef.current >= 7) {
      glyphClicksRef.current = 0;
      setGlyphMessage(true);
      setEggToast("◆ the core remembers you");
      vibrate(20);
    } else if (glyphClicksRef.current >= 4) {
      setEggToast(`${7 - glyphClicksRef.current}…`);
    }
  }, [setGlyphMessage, setEggToast]);

  /* =========================================================
     15. Egg toast auto-dismiss
  ========================================================= */
  useEffect(() => {
    if (!eggToast) return;
    const t = window.setTimeout(() => setEggToast(""), 3000);
    return () => window.clearTimeout(t);
  }, [eggToast, setEggToast]);

  /* =========================================================
     16. Cosmic mode Esc to exit
  ========================================================= */
  useEffect(() => {
    if (!cosmicMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCosmicMode(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cosmicMode, setCosmicMode]);

  /* =========================================================
     17. Keep sidebar tree open for current chapter's arc
  ========================================================= */
  useEffect(() => {
    if (section === "manuscript") {
      ensureArcOpen(CH[ch].arc);
    }
  }, [section, ch, ensureArcOpen]);

  /* =========================================================
     18. Scroll active chapter into view in sidebar tree
  ========================================================= */
  useEffect(() => {
    if (section === "manuscript") {
      const t = window.setTimeout(() => {
        activeChRef.current?.scrollIntoView({ block: "nearest" });
      }, 100);
      return () => window.clearTimeout(t);
    }
  }, [section, ch]);

  /* =========================================================
     19. Show resume prompt when entering a chapter with saved progress
  ========================================================= */
  useEffect(() => {
    setResumeVisible(section === "manuscript" && (chProgressMap[ch] || 0) > 0.05);
  }, [section, ch, chProgressMap, setResumeVisible]);

  /* =========================================================
     20. Screen-reader announcement on view change
  ========================================================= */
  useEffect(() => {
    if (section === "manuscript") {
      const c = CH[ch];
      setAnnounce(`Manuscript, Chapter ${c.n}, ${c.title}`);
    } else {
      const meta = VIEW_META[section];
      if (meta) setAnnounce(meta.title || meta.tag);
    }
  }, [section, ch, setAnnounce]);

  /* =========================================================
     21. Swipe gestures (touch only)
  ========================================================= */
  useEffect(() => {
    if (!isTouch()) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onStart = (e: TouchEvent) => {
      if (cmdkOpen) return;
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      tracking = true;
    };
    const onEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      if (cmdkOpen) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dy) > 80) return;

      if (!mobileOpen && startX < 28 && dx > 60) {
        setMobileOpen(true);
        vibrate(10);
      } else if (mobileOpen && dx < -60) {
        setMobileOpen(false);
        vibrate(10);
      } else if (!mobileOpen && section === "manuscript") {
        if (dx > 60 && ch > 0) {
          setCh(ch - 1);
          scrollToTop();
          vibrate(10);
        } else if (dx < -60 && ch < CH.length - 1) {
          setCh(ch + 1);
          scrollToTop();
          vibrate(10);
        }
      }
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [mobileOpen, section, ch, cmdkOpen, setMobileOpen, setCh]);

  /* =========================================================
     22. TRY button dispatcher (Easter Eggs view)
  ========================================================= */
  const tryEgg = useCallback(
    (id: string) => {
      vibrate(15);
      if (id === "cosmic") {
        setCosmicMode(true);
        setEggToast("◆ COSMIC MODE UNLOCKED — press Esc to return");
      } else if (id === "glyph") {
        setGlyphMessage(true);
        setEggToast("◆ the core remembers you");
      } else if (id === "lullaby") {
        setLullabyText(
          "…the song does not come closer. it never comes closer. but it does not stop, either…"
        );
        setEggToast("♪ a lullaby stirs in the deep");
        window.setTimeout(() => setLullabyText(""), 6000);
      }
    },
    [setCosmicMode, setEggToast, setGlyphMessage, setLullabyText]
  );

  /* =========================================================
     Render
  ========================================================= */
  const announce = useDc((s) => s.announce);
  const showBackToTop = useDc((s) => s.showBackToTop);

  const renderView = () => {
    switch (section) {
      case "overview":
        return <OverviewView />;
      case "manuscript":
        return <ManuscriptView />;
      case "world":
        return <WorldView />;
      case "craft":
        return <CraftView />;
      case "easter":
        return <EasterEggsView onTry={tryEgg} />;
      default:
        return null;
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="aria-live" aria-live="polite" aria-atomic="true">
        {announce}
      </div>
      <div className="atmos-scanlines" aria-hidden="true" />
      <div className="atmos-vignette" aria-hidden="true" />
      <div className="atmos-grain" aria-hidden="true" />

      {!booted && <Boot onDone={() => setBooted(true)} />}

      {cmdkOpen && <CommandPalette />}
      {settingsOpen && <SettingsPanel panelRef={settingsPanelRef} />}
      {shortcutsOpen && <ShortcutsOverlay />}

      <div className={`app${focusMode ? " focus-mode" : ""}`}>
        <TopBar menuBtnRef={menuBtnRef} onGlyphClick={onGlyphClick} />
        <div className="workspace">
          <Sidebar sidebarRef={sidebarRef} activeChRef={activeChRef} />
          <main className="main" id="main">
            {renderView()}
          </main>
        </div>
        <footer className="footer">
          <span>{FOOTER.left}</span>
          <span className="cycle-counter">
            {`Cycle 27,072 · Chapter ${ch + 1} of 63 · ${stability.toFixed(1)}% remains`}
          </span>
          <span>{FOOTER.right}</span>
        </footer>
      </div>

      {focusMode && (
        <button
          className="focus-exit"
          onClick={() => setFocusMode(false)}
          aria-label="Exit focus mode"
        >
          ✕ EXIT FOCUS
        </button>
      )}

      <EasterOverlays />
      <BackToTop show={showBackToTop} />
      <MusicPlayer />
    </>
  );
}

export default function Home() {
  return <DungeoncoreApp />;
}
