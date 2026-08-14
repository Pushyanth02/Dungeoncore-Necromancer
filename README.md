# Dungeoncore Necromancer — A Reading Platform

A serialized-novel reading platform built with Next.js 16. Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops.

The reader begins where the protagonist begins — an animal consciousness in a dark place that is also its body — and the interface itself evolves as the story deepens from dungeon-management fantasy into cosmic tragedy.

> **Single dark theme.** The platform ships with one carefully tuned dark aesthetic (the void). There is no light or sepia theme, so the atmosphere and contrast are consistent everywhere.

## Features

- **63-chapter manuscript** — full prose (Ch 1–3) and structured treatment outlines (Ch 4–63)
- **7-arc architecture map** — expandable chapter lists with boss/temporal-anchor markers
- **World Codex** — chronology, eight-faction codex, antagonist dossiers (tabbed)
- **Craft & Endings** — foreshadowing registry with live filter + three terminal vectors
- **Unified search** (⌘K) — fuzzy full-archive search across every chapter, faction, chronology event, antagonist dossier, and foreshadowing entry, with match-context snippets
- **Reading settings** — serif/mono font, column width, line height, focus mode
- **Bookmarks + progress tracking** — per-chapter scroll progress, resume prompt, mark-as-read
- **Print / Save-as-PDF** — every chapter can be printed (or saved as a PDF) from the manuscript toolbar via the browser's native print dialog
- **Hidden features** — four easter eggs (Konami code, glyph-7-clicks, lullaby typing, reality-decay meter)
- **Generative ambient music** — six Web Audio soundscapes with crossfade track switching, per-soundscape reverb, compressor, and convolver
- **Full accessibility** — WCAG AA, reduced-motion support, focus traps, ARIA live announcements, keyboard navigation
- **Cross-platform** — responsive (mobile/tablet/desktop), touch swipe gestures, haptic feedback

## Generative Audio Engine (Web Audio API)

The ambient music player generates real-time procedural soundscapes directly in the browser with zero external audio assets:

| Soundscape | Mood / Arc Alignment | Waveform & Root | Harmonics & Texture |
|---|---|---|---|
| **The Deep Blue** | Atmospheric · Submarine · Arc I | Sine · 55 Hz (A1) | [1, 1.5, 2, 3] with 800 Hz lowpass filter |
| **Ancient Stone** | Ambient · Meditative · Arc I–II | Triangle · 65.4 Hz (C2) | [1, 1.25, 2, 2.5, 4] with 600 Hz lowpass filter |
| **The Procession** | Tense · Marching · Arc II | Sawtooth · 49 Hz (G1) | [1, 1.5, 2.01, 3, 4.02] + filtered noise bed |
| **Contradictions** | Uneasy · Detuned · Arc III | Triangle · 58.27 Hz (A♯1) | [1, 1.06, 1.5, 2.83, 4.24] + detuned chorusing |
| **Cosmic Drift** | Cinematic · Vast · Arc V–VI | Sine · 41.2 Hz (E1) | [1, 1.5, 2, 3, 4, 6] with spatial convolver reverb |
| **The Lullaby** | Ethereal · Melancholic · Arc VII | Triangle · 73.42 Hz (D2) | [1, 1.2, 1.5, 2, 3] with deep LFO amplitude drift |

### Audio Pipeline Architecture

```
Oscillators (Harmonics) ──► Lowpass Filters ──► LFO Modulators ──┐
                                                                ▼
Noise Generator ──────────► Noise Filter ─────► Noise Gain ──► Soundscape Master Gain
                                                                      │
        ┌─────────────────────────────────────────────────────────────┴────────────────────────┐
        ▼                                                                                      ▼
Shared Dry Send                                                                    Shared Convolver Reverb
        │                                                                                      │
        ▼                                                                                      ▼
Master Output Gain Node ◄────────────────────────────────────────────────────────── Reverb Gain Node
        │
        ▼
Dynamics Compressor / Limiter ──► Audio Destination (Speakers / Headphones)
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, static export) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) (New York) + Radix UI |
| State | Zustand (with `persist` middleware) |
| Icons | lucide-react |
| Audio | Web Audio API (real-time generative DSP synthesis) |
| Fonts | Playfair Display, Literata, JetBrains Mono (`next/font`) |
| Linting | ESLint 9 + eslint-config-next |

> **No database, no server runtime.** The site is a fully static export (`output: "export"`) deployable to GitHub Pages, Netlify, Cloudflare Pages, or any static host. All state lives in the browser (`localStorage`).

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 20
- [Bun](https://bun.sh/) (recommended runtime & package manager)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended — workspace config is included)

### Install & Run

```bash
# 1. Install dependencies
bun install

# 2. Start the dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start the dev server on port 3000 |
| `bun run build` | Static export → `out/` directory |
| `bun run lint` | Run ESLint |

## Editor Setup (Visual Studio Code)

The repository includes a `.vscode/` workspace configuration so the project opens and debugs seamlessly:

| File | Purpose |
|------|---------|
| `.vscode/settings.json` | Format-on-save, ESLint auto-fix, Tailwind IntelliSense, workspace TypeScript SDK, 2-space indent |
| `.vscode/extensions.json` | Recommended extensions (Tailwind CSS, ESLint, Prettier, Bun, GitHub Actions, GitLens) |
| `.vscode/launch.json` | Debug configs: server-side, client-side (Chrome), and full-stack |
| `.vscode/tasks.json` | Tasks for `dev`, `build`, `lint`, `install`, and a `setup` compound task |

**To debug:** open the Run & Debug panel (⌘⇧D / Ctrl+Shift+D) and pick *"Next.js: debug full stack"*. This launches `bun run dev` with the Node inspector and attaches Chrome to `http://localhost:3000`.

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `⌘K` / `Ctrl+K` | Search the archive (sections, chapters, factions, chronology, antagonists, foreshadowing) |
| `⌘.` / `Ctrl+.` | Reading settings |
| `F` | Toggle focus mode |
| `?` | Shortcuts help |
| `←` / `→` | Previous / next chapter (in manuscript) |
| `Esc` | Close overlay / drawer |

## Printing / Saving a Chapter as PDF

The platform uses the browser's native print pipeline (no server-side renderer required):

1. Open any chapter in the **Manuscript** view.
2. Click the **print icon** in the chapter toolbar (or press `⌘P` / `Ctrl+P`).
3. In the print dialog, choose **Save as PDF** as the destination.

A dedicated `@media print` stylesheet hides all UI chrome and renders only the chapter prose on a clean white page with readable dark text.

## Architecture Notes

**State management:** All UI state lives in a single Zustand store with `persist` middleware that auto-saves a slice to `localStorage`. The store uses `skipHydration` + an explicit `rehydrate()` call on mount to avoid SSR/CSR hydration mismatches — the boot overlay hides any pre-hydration default state.

**Component architecture:** The root orchestrator owns cross-cutting effects (persistence rehydration, theme application, keyboard shortcuts, scroll progress, easter-egg sequencers, swipe gestures) and delegates rendering to modular view components that read from the store directly.

**Narrative data:** All prose, chapter metadata, faction codex entries, chronology, antagonists, foreshadowing, and easter-egg definitions live in typed narrative models — pure data, no rendering logic.

**Generative audio:** The music player synthesizes six distinct ambient soundscapes using the Web Audio API (no external audio files). Each soundscape uses layered oscillators with per-harmonic lowpass filtering, LFO amplitude modulation, a master compressor/limiter, and convolver reverb with per-soundscape reverb-send amounts. Track switching uses a crossfade (fade-out old + fade-in new) so playback is never interrupted. The shared master chain (compressor → destination, reverb/dry → output) is wired once; only per-soundscape nodes are created and torn down on switch, preventing signal-summing distortion.

**Search:** The ⌘K command palette is the single search entry point. A shared search index is built once from the story data (sections, all 63 chapters with full prose, 8 factions, chronology, antagonist dossiers, foreshadowing) and filtered with a fuzzy subsequence matcher. Results are grouped and capped per group, with match-context snippets for non-section entries.

## Contributing

See [`CONTRIBUTING.md`](./.github/CONTRIBUTING.md) for the branch strategy, commit conventions, and local checklist. The short version: branch off `main` as `feat/<scope>/<desc>`, keep branches short-lived, and ensure `bun run lint` and `bun run build` pass before opening a PR.

## License

[MIT](./LICENSE)

