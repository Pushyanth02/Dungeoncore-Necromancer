import { useLayoutEffect } from "react";
import { asset, BASE_PATH } from "@/lib/asset";
import { CH, SIDEBAR_SECTIONS } from "@/lib/story-data";
import { connectLibrary } from "./library";
import { useDcStore, type DcState } from "./store";
import { pad } from "./utils";

export const chapterUrl = (index: number) => asset(`/read/${pad(CH[index].n)}/`);

function address({ section, ch }: DcState) {
  if (section === "manuscript") return chapterUrl(ch);
  return asset("/") + (section === "overview" ? "" : "?view=" + section);
}

export function useReaderNavigation() {
  const store = useDcStore();
  useLayoutEffect(() => {
    const disconnect = connectLibrary(store);
    const history = window.history;
    const original = history.scrollRestoration;
    history.scrollRestoration = "manual";
    let restoring = false;

    function restore() {
      const url = new URL(location.href);
      const legacy = url.hash.match(/^#ch=(\d+)$/);
      const path = url.pathname.slice(BASE_PATH.length).match(/^\/read\/(\d+)\/?$/);
      const chapter = Number((legacy ?? path)?.[1]) - 1;
      restoring = true;
      if (CH[chapter]) {
        store.getState().openChapter(chapter);
        if (legacy) history.replaceState(null, "", chapterUrl(chapter));
      } else {
        const section = SIDEBAR_SECTIONS.find(s => s.id === url.searchParams.get("view"));
        store.getState().goSection(section?.id ?? "overview");
      }
      restoring = false;
    }
    restore();
    const current = store.getState();
    if (current.section === "manuscript") store.setState({ lastChapter: current.ch });
    else if (current.lastChapter !== null) current.setCh(current.lastChapter);

    const unsubscribe = store.subscribe((state, prev) => {
      if (prev.section === state.section && prev.ch === state.ch) return;
      if (!restoring) history.pushState(null, "", address(state));
      if (state.section === "manuscript") store.setState({lastChapter: state.ch});
    });
    const onHash = () => { if (location.hash.startsWith("#ch=")) restore(); };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", restore);
    return () => {
      disconnect();
      unsubscribe();
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", restore);
      history.scrollRestoration = original;
    };
  }, [store]);
}

// A resume prompt belongs to one visit. Layout, hydration and a scroll reset
// must never be interpreted as a new reading position.
export function useReadingPosition(section: DcState["section"], ch: number) {
  const store = useDcStore();
  useLayoutEffect(() => {
    const reading = section === "manuscript";
    const saved = store.getState().chProgressMap[ch] ?? 0;
    store.setState({ progress: 0, showBackToTop: false, resumeVisible: reading && saved > 0.05 });
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
    let frame = 0;
    let moved = false;
    let pending = false;
    let timer = 0;

    function save() {
      window.clearTimeout(timer);
      if (!pending || store.getState().ch !== ch) return;
      pending = false;
      const current = document.elementFromPoint(innerWidth / 2, 115)?.closest<HTMLElement>("[data-block]");
      store.getState().setChProgress(ch, store.getState().progress, current?.dataset.block);
    }
    function update() {
      frame = 0;
      const height = document.documentElement.scrollHeight - innerHeight;
      if (height <= 0) return;
      const progress = Math.min(1, Math.max(0, scrollY / height));
      store.setState({ progress, showBackToTop: scrollY > 480 });
      if (!reading || (!moved && scrollY <= 0)) return;
      moved = true;
      if (store.getState().resumeVisible) store.setState({resumeVisible: false});
      pending = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(save, 130);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const flush = () => { if (document.hidden) save(); };
    const beforeChange = store.subscribe((s, prev) => {
      if (s.ch !== prev.ch || s.section !== prev.section) {
        // A fast next/previous gesture can precede the debounced write.
        if (pending && prev.section === "manuscript") {
          pending = false;
          prev.setChProgress(prev.ch, prev.progress);
        }
      }
    });
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("pagehide", save);
    return () => {
      beforeChange();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", save);
    };
  }, [section, ch, store]);
}
