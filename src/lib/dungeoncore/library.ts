import { CH, FONT_SCALE } from "@/lib/story-data";
import type { DcState, ReaderStore, ReadingSettings } from "./store";

// Separate item keys make concurrent edits independent, including explicit removals.
// A legacy save is only read. A failed migration can safely restart on the next visit.
const prefix = "dungeoncore:v2:";
const ids = CH.map(c => String(c.n).padStart(2, "0"));
const key = (field: string, index: number) => field + ":" + ids[index];

function settings(value: Partial<ReadingSettings> | null): ReadingSettings {
  return {
    fontFamily: value?.fontFamily === "mono" ? "mono" : "serif",
    readingWidth: value?.readingWidth === "wide" || value?.readingWidth === "narrow" ? value.readingWidth : "normal",
    lineHeight: value?.lineHeight === "tight" || value?.lineHeight === "loose" ? value.lineHeight : "normal",
  };
}

function validFraction(value: unknown): value is number {
  return typeof value === "number" && value >= 0 && value <= 1;
}

function migrate(storage: Storage) {
  if (storage.getItem(prefix + "ready")) return;
  const raw = storage.getItem("dungeoncore-store");
  const legacy = raw ? JSON.parse(raw) : null;
  const previous: Partial<DcState> | undefined = legacy?.version === 1 ? legacy.state : undefined;
  function seed(field: string, value: unknown) {
    if (storage.getItem(prefix + field) === null) storage.setItem(prefix + field, JSON.stringify(value));
  }
  if (previous) {
    for (const [i, id] of ids.entries()) {
      if (previous.ch === i && (previous.section === "manuscript" || i > 0 || previous.chProgressMap?.[i])) seed("last", id);
      if (Array.isArray(previous.bookmarks) && previous.bookmarks.includes(i)) seed(key("bookmark", i), true);
      if (Array.isArray(previous.readChapters) && previous.readChapters.includes(i)) seed(key("read", i), true);
      const frac = previous.chProgressMap?.[i];
      if (validFraction(frac)) seed(key("position", i), { frac });
    }
    if (previous.settings) seed("settings", settings(previous.settings));
    if (typeof previous.fontScale === "number") seed("scale", previous.fontScale);
  }
  storage.setItem(prefix + "ready", "1");
}

function load(storage: Storage): Partial<DcState> {
  const read = (name: string) => JSON.parse(storage.getItem(prefix + name) ?? "null");
  const bookmarks: number[] = [], readChapters: number[] = [];
  const chProgressMap: Record<number, number> = {}, anchors: Record<number, string> = {};
  ids.forEach((_, i) => {
    if (read(key("bookmark", i)) === true) bookmarks.push(i);
    if (read(key("read", i)) === true) readChapters.push(i);
    const pos = read(key("position", i));
    if (validFraction(pos?.frac)) {
      chProgressMap[i] = pos.frac;
      if (typeof pos.anchor === "string") anchors[i] = pos.anchor;
    }
  });
  const scale = read("scale");
  const last = ids.indexOf(read("last"));
  return {
    bookmarks, readChapters, chProgressMap, anchors,
    lastChapter: last < 0 ? null : last,
    settings: settings(read("settings")),
    fontScale: typeof scale === "number" ? Math.min(FONT_SCALE.max, Math.max(FONT_SCALE.min, scale)) : 1,
  };
}

export function connectLibrary(store: ReaderStore) {
  let storage: Storage;
  let syncing = false;
  const fallback = () => store.setState({ sessionOnly: true });
  try {
    storage = window.localStorage;
    migrate(storage);
    store.setState(load(storage));
  } catch {
    fallback();
  }
  const sync = (event: StorageEvent) => {
    if (store.getState().sessionOnly || (event.key && !event.key.startsWith(prefix))) return;
    syncing = true;
    try {
      store.setState(load(storage));
    } catch {
      fallback();
    } finally {
      syncing = false;
    }
  };
  const unsubscribe = store.subscribe((s, prev) => {
    if (syncing || s.sessionOnly) return;
    try {
      const write = (k: string, value: unknown) => storage.setItem(prefix + k, JSON.stringify(value));
      if (s.settings !== prev.settings) write("settings", s.settings);
      if (s.fontScale !== prev.fontScale) write("scale", s.fontScale);
      if (s.lastChapter !== prev.lastChapter && s.lastChapter !== null) write("last", ids[s.lastChapter]);
      for (const field of ["bookmarks", "readChapters"] as const) {
        if (s[field] === prev[field]) continue;
        for (const i of new Set([...s[field], ...prev[field]])) {
          const included = s[field].includes(i);
          if (included !== prev[field].includes(i)) write(key(field === "bookmarks" ? "bookmark" : "read", i), included);
        }
      }
      if (s.chProgressMap !== prev.chProgressMap || s.anchors !== prev.anchors) {
        ids.forEach((_, i) => {
          if (s.chProgressMap[i] !== prev.chProgressMap[i] || s.anchors[i] !== prev.anchors[i]) {
            write(key("position", i), { frac: s.chProgressMap[i], anchor: s.anchors[i] });
          }
        });
      }
    } catch {
      fallback();
    }
  });
  window.addEventListener("storage", sync);
  return () => {
    unsubscribe();
    window.removeEventListener("storage", sync);
  };
}
