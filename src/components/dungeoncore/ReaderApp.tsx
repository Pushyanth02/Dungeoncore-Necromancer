"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CH, FONT_SCALE, FOOTER, REALITY_STABILITY, VIEW_META } from "@/lib/story-data";
import { createReader, ReaderContext, useDc, useDcStore } from "@/lib/dungeoncore/store";
import { useFocusTrap, useMediaQuery } from "@/lib/dungeoncore/hooks";
import { useReaderNavigation, useReadingPosition } from "@/lib/dungeoncore/navigation";
import { isTouch, vibrate } from "@/lib/dungeoncore/utils";

import { Boot } from "@/components/dungeoncore/Boot";
import { TopBar } from "@/components/dungeoncore/TopBar";
import { Sidebar } from "@/components/dungeoncore/Sidebar";
import { SettingsPanel } from "@/components/dungeoncore/SettingsPanel";
import { ShortcutsOverlay } from "@/components/dungeoncore/ShortcutsOverlay";
import { CommandPalette } from "@/components/dungeoncore/CommandPalette";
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
  const store = useDcStore();
  const sessionOnly = useDc((s) => s.sessionOnly);
  const spoilers = useDc(s => s.spoilers);
  const entryId = useDc((s) => s.entryId);
  const setStability = useDc((s) => s.setStability);
  const setFlash = useDc((s) => s.setFlash);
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
  const ensureArcOpen = useDc((s) => s.ensureArcOpen);
  const setAnnounce = useDc((s) => s.setAnnounce);
  const eggToast = useDc((s) => s.eggToast);

  /* ---------------- refs ---------------- */
  const sidebarRef = useRef<HTMLElement>(null);
  const activeChRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const settingsPanelRef = useRef<HTMLDivElement>(null);

  useReaderNavigation();
  useReadingPosition(section, ch);

  useEffect(() => {
    if (!entryId || cmdkOpen || !spoilers) return;
    const target = document.getElementById(entryId);
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({block:"center", behavior:"instant"});
    }
    store.setState({ entryId: null });
  }, [entryId, cmdkOpen, section, spoilers, store]);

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
    const widthMap = { narrow: "56ch", normal: "65ch", wide: "82ch" };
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
     9. Focus trap on mobile drawer
  ========================================================= */
  useFocusTrap(sidebarRef, mobileOpen);

  /* =========================================================
     10. Body scroll lock + focus management for drawer
  ========================================================= */
  const desktop = useMediaQuery("(min-width: 768px)");
  useEffect(() => {
    if (desktop && mobileOpen) setMobileOpen(false);
  }, [desktop, mobileOpen, setMobileOpen]);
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
    if (!booted || cmdkOpen || settingsOpen || shortcutsOpen) {
      document.body.classList.add("no-scroll");
      return () => document.body.classList.remove("no-scroll");
    }
  }, [booted, cmdkOpen, settingsOpen, shortcutsOpen]);

  /* =========================================================
     12. Global keyboard shortcuts
  ========================================================= */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!booted) return;
      const tag = (e.target as HTMLElement)?.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA";
      if (!mobileOpen && !settingsOpen && !shortcutsOpen && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen(!cmdkOpen);
        return;
      }
      if (!mobileOpen && !cmdkOpen && !shortcutsOpen && (e.metaKey || e.ctrlKey) && e.key === ".") {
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
      if (inInput || e.altKey || e.ctrlKey || e.metaKey || mobileOpen) return;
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
        } else if (e.key === "ArrowRight" && ch < CH.length - 1) {
          setCh(ch + 1);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    section,
    ch,
    booted, mobileOpen,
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
      if (!booted || (e.target as HTMLElement)?.closest("input,textarea,[contenteditable]")) return;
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
  }, [booted, setCosmicMode, setEggToast, setLullabyText]);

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
     20. Screen-reader announcement on view change
  ========================================================= */
  useEffect(() => {
    if (section === "manuscript") {
      const c = CH[ch];
      document.title = c.title + " · Dungeoncore Necromancer";
      setAnnounce(`Manuscript, Chapter ${c.n}, ${c.title}`);
    } else {
      const meta = VIEW_META[section];
      document.title = "Dungeoncore Necromancer — A Reading Platform";
      if (meta) setAnnounce(meta.title || meta.tag);
    }
  }, [section, ch, setAnnounce]);

  /* =========================================================
     21. Swipe gestures (touch only)
  ========================================================= */
  useEffect(() => {
    if (!isTouch() || focusMode) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onStart = (e: TouchEvent) => {
      tracking = false;
      if (!booted || cmdkOpen || settingsOpen || shortcutsOpen || e.touches.length !== 1 ||
          (e.target as HTMLElement).closest("input,button,.tabbar,.music-player")) return;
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
          vibrate(10);
        } else if (dx < -60 && ch < CH.length - 1) {
          setCh(ch + 1);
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
  }, [booted, settingsOpen, shortcutsOpen, mobileOpen, section, ch, cmdkOpen, setMobileOpen, setCh, focusMode]);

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
    if ((section === "craft" || section === "world") && !spoilers) {
      return (
        <section className="view disclosure">
          <div className="eyebrow">Spoiler warning</div>
          <h1>{section === "world" ? "World Codex" : "Craft & Endings"}</h1>
          <p>{VIEW_META[section].sub}</p>
          <div className="cover-actions">
            <button className="begin" onClick={() => store.setState({spoilers:true})}>Reveal archive</button>
            <button className="replay" onClick={() => store.getState().goSection("overview")}>Back to library</button>
          </div>
        </section>
      );
    }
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
      <a inert={!booted} className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="aria-live" aria-live="polite" aria-atomic="true">
        {announce}
      </div>
      <div className="atmos-scanlines" aria-hidden="true" />
      <div className="atmos-vignette" aria-hidden="true" />
      <div className="atmos-grain" aria-hidden="true" />

      {!booted && <Boot onDone={() => { setBooted(true); requestAnimationFrame(() => document.getElementById("main")?.focus({preventScroll:true})); }} />}

      {cmdkOpen && <CommandPalette />}
      {settingsOpen && <SettingsPanel panelRef={settingsPanelRef} />}
      {shortcutsOpen && <ShortcutsOverlay />}

      <div inert={!booted || cmdkOpen || settingsOpen || shortcutsOpen} className={`app ${section}${focusMode ? " focus-mode" : ""}`}>
        <TopBar menuBtnRef={menuBtnRef} onGlyphClick={onGlyphClick} />
        <div className="workspace">
          {(section === "manuscript" || mobileOpen) && !focusMode &&
            <Sidebar sidebarRef={sidebarRef} activeChRef={activeChRef} />}
          <main className="main" id="main" tabIndex={-1} inert={mobileOpen}>
            {sessionOnly && <p className="session-note" role="status">Storage unavailable. Progress is saved for this session only.</p>}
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
      <div inert={!booted || cmdkOpen || settingsOpen || shortcutsOpen || mobileOpen}>
        <BackToTop show={showBackToTop} />
      </div>
    </>
  );
}

export default function ReaderApp({ initialChapter }: { initialChapter?: number }) {
  const [store] = useState(() => createReader(initialChapter));
  return <ReaderContext.Provider value={store}><DungeoncoreApp /></ReaderContext.Provider>;
}
