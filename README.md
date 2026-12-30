[![Dungeoncore Necromancer — Cycle 27,072](docs/heartbeat.svg)](https://pushyanth02.github.io/Dungeoncore-Necromancer/)

**[Open the library](https://pushyanth02.github.io/Dungeoncore-Necromancer/)** · [Read chapter one](https://pushyanth02.github.io/Dungeoncore-Necromancer/read/01/) · [Download v1](https://github.com/Pushyanth02/Dungeoncore-Necromancer/releases/tag/v1)

> I am the dark between the stones. I am the stones.

A dungeon wakes to the sound of a blue heartbeat. Five strangers descend with lanterns. To them, this is a place to explore. To the dungeon, every step is a wound.

## What’s in v1

Explore seven illustrated arcs across **3 full chapters and 60 outlines**. Bookmark chapters, resume your last reading position or switch on a soundscape. Your library stays in your browser.

[![Deploy to GitHub Pages](https://github.com/Pushyanth02/Dungeoncore-Necromancer/actions/workflows/deploy.yml/badge.svg)](https://github.com/Pushyanth02/Dungeoncore-Necromancer/actions/workflows/deploy.yml)
[![CI](https://github.com/Pushyanth02/Dungeoncore-Necromancer/actions/workflows/ci.yml/badge.svg)](https://github.com/Pushyanth02/Dungeoncore-Necromancer/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.1-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.8-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4.3.3-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Bun](https://img.shields.io/badge/Bun-1.3.14-fbf0df?logo=bun)](https://bun.sh/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

The cover takes its blue sun from the first chapter and its five lantern bearers from the second. The cover, journal and three doors are AI-generated illustrations in a limited woodcut palette. Each arc has a separate editable SVG in `public/art/`. The emblem echoes the reflections beneath the sun.

---

## Table of Contents

- [Features](#features)
- [Platform Views](#platform-views)
- [Generative Audio Engine](#generative-audio-engine-web-audio-api)
- [Interactive Secrets & Easter Eggs](#interactive-secrets--easter-eggs)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start & Local Development](#quick-start--local-development)
- [Deployment to GitHub Pages](#deployment-to-github-pages)
- [Architecture & Design Principles](#architecture--design-principles)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **63-Chapter Manuscript** — Chapters 1–3 are full prose. Chapters 4–63 are outlines with story beats and spoilers.
- **7-Arc Narrative Architecture** — Expandable chapter lists tagged with boss encounters, climax milestones, and temporal anchors.
- **Interactive World Codex** — Comprehensive 8-faction compendium, deep chronological timeline, and antagonist profiles.
- **Craft & Endings Registry** — Live-filtered foreshadowing index tracking story threads across all arcs alongside three terminal outcome vectors.
- **Unified Command Palette (`⌘K` / `Ctrl+K`)** — High-speed fuzzy search across all sections, chapters, factions, chronology events, antagonist dossiers, and foreshadowing entries with contextual excerpts.
- **Customizable Reading Engine** — Switch between Serif and Monospace typography, adjust font scale, customize column widths, modify line height, and toggle distraction-free Focus Mode.
- **Progress Tracking & Bookmarks** — Automatic per-chapter scroll progress saving, resume-reading prompts, and mark-as-read toggles backed by `localStorage`.
- **Native Print-to-PDF Engine** — Clean print stylesheet (`@media print`) that isolates prose onto pristine, readable white pages and strips all chrome.
- **Generative Ambient Music Synthesizer** — Six real-time procedural soundscapes created directly in browser memory using the Web Audio API with zero external audio assets.
- **Accessibility features** — Keyboard navigation, focus trapping, ARIA live region announcements, and reduced-motion query support.
- **Zero Server Runtime** — 100% static export (`output: "export"`) deployable to GitHub Pages, Cloudflare Pages, Netlify, or any static hosting service.

---

## Platform Views

| View | Description | Key Capabilities |
|---|---|---|
| **Overview** | Narrative architecture and map | 7-arc structure, chapter status indicators, core stats, quick-jump links |
| **Manuscript** | Core reading interface | Chapter reader, progress indicator, reading settings, PDF export, prev/next chapter navigation |
| **World Codex** | Worldbuilding and lore archive | 8 interactive factions, chronological events timeline, antagonist dossiers |
| **Craft & Endings** | Writer's craft and story architecture | Foreshadowing matrix with status filters, terminal loop outcome vectors |
| **Easter Eggs** | Secret layers & terminal logs | Reality stability monitor, unlockable narrative logs, glyph resonance |

---

## Generative Audio Engine (Web Audio API)

The built-in ambient player generates procedural audio landscapes in real time directly on the client's audio device:

| Soundscape | Narrative Alignment | Root Frequency | Harmonics & Waveform | Filter & Space |
|---|---|---|---|---|
| **The Deep Blue** | Submarine · Atmospheric · Arc I | `55.0 Hz` (A1) | Sine · `[1, 1.5, 2, 3]` | 800 Hz LPF · 35% Convolver |
| **Ancient Stone** | Ambient · Meditative · Arc I–II | `65.4 Hz` (C2) | Triangle · `[1, 1.25, 2, 2.5, 4]` | 600 Hz LPF · 45% Convolver |
| **The Procession** | Tense · Marching · Arc II | `49.0 Hz` (G1) | Sawtooth · `[1, 1.5, 2.01, 3, 4.02]` | 500 Hz LPF · Filtered Noise |
| **Contradictions** | Uneasy · Detuned · Arc III | `58.27 Hz` (A♯1) | Triangle · `[1, 1.06, 1.5, 2.83, 4.24]` | 900 Hz LPF · 15¢ Detune |
| **Cosmic Drift** | Cinematic · Vast · Arc V–VI | `41.2 Hz` (E1) | Sine · `[1, 1.5, 2, 3, 4, 6]` | 1200 Hz LPF · 60% Convolver |
| **The Lullaby** | Ethereal · Melancholic · Arc VII | `73.42 Hz` (D2) | Triangle · `[1, 1.2, 1.5, 2, 3]` | 1500 Hz LPF · Slow LFO Drift |

### DSP Synthesis Graph

```
Oscillators (Harmonic Stack) ──► Lowpass Filters ──► LFO Modulators ──┐
                                                                       ▼
Noise Generator ───────────────► Noise Filter ────► Noise Gain ──► Soundscape Master Gain
                                                                            │
               ┌────────────────────────────────────────────────────────────┴────────────────────────┐
               ▼                                                                                     ▼
       Shared Dry Send                                                                       Convolver Reverb
               │                                                                                     │
               ▼                                                                                     ▼
       Master Output Node ◄────────────────────────────────────────────────────────────── Reverb Gain Node
               │
               ▼
       Dynamics Compressor / Limiter ──► Audio Destination (Speakers / Headphones)
```

---

## Interactive Secrets & Easter Eggs

The platform features multiple hidden interaction layers embedded within the interface:

- **The Konami Code**: Enter `↑ ↑ ↓ ↓ ← → ← → B A` anywhere on the site to trigger the Cosmic Decay overlay.
- **The Core Glyph**: Click the header glyph icon 7 times in succession to reveal hidden protagonist memories.
- **The Lullaby Resonance**: Type `lullaby` outside a text field to reveal a hidden message.
- **Reality Stability Meter**: The footer tracks stability as you move through the chapters.

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| <kbd>⌘</kbd> <kbd>K</kbd> / <kbd>Ctrl</kbd> <kbd>K</kbd> | Open Search / Command Palette |
| <kbd>⌘</kbd> <kbd>.</kbd> / <kbd>Ctrl</kbd> <kbd>.</kbd> | Toggle Reading Settings Drawer |
| <kbd>F</kbd> | Toggle Focus Mode (distraction-free reading) |
| <kbd>?</kbd> / <kbd>Shift</kbd> <kbd>/</kbd> | Open Keyboard Shortcuts Cheatsheet |
| <kbd>←</kbd> / <kbd>→</kbd> | Jump to Previous / Next Chapter (in Manuscript) |
| <kbd>Esc</kbd> | Dismiss overlays, drawers, and modal panels |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Static Export) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) + PostCSS |
| **State Management** | [Zustand 5](https://github.com/pmndrs/zustand) (with `persist` middleware) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Typography** | Playfair Display, Literata, JetBrains Mono (`next/font`) |
| **Runtime & Package Manager** | [Bun](https://bun.sh/) (compatible with Node.js ≥ 20.9) |
| **CI / CD & Deployment** | GitHub Actions + GitHub Pages |

---

## Project Structure

```
Dungeoncore-Necromancer/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Lint and test static build on pull requests
│       └── deploy.yml             # Automatic build and deployment to GitHub Pages
├── .vscode/                       # VS Code workspace settings, tasks, and debug configs
├── public/
│   ├── .nojekyll                  # Prevents GitHub Pages from stripping _next assets
│   ├── art/                       # Chapter artwork and visual assets
│   ├── favicon.svg                # Vector site icon
│   └── site.webmanifest           # Progressive web app manifest
├── src/
│   ├── app/
│   │   ├── globals.css            # Tailored theme tokens, typography, and print styles
│   │   ├── layout.tsx             # Root layout with font optimization and metadata
│   │   └── page.tsx               # Library entry point and reader shell
│   ├── components/
│   │   ├── ErrorBoundary.tsx      # Application error boundary
│   │   └── dungeoncore/           # Modular reader components & views
│   │       ├── views/             # Overview, Manuscript, World, Craft, EasterEggs views
│   │       ├── Boot.tsx           # Optional opening sequence
│   │       ├── CommandPalette.tsx # ⌘K fuzzy archive search
│   │       ├── MusicPlayer.tsx    # Web Audio real-time DSP synthesizer
│   │       ├── SettingsPanel.tsx  # Typography, scale, and layout customization
│   │       └── TopBar.tsx         # Navigation header and progress indicator
│   └── lib/
│       ├── asset.ts               # Base-path URL resolver for GitHub Pages subpaths
│       ├── story-data.ts          # Typed manuscript data, lore codex, and chapter registry
│       └── dungeoncore/           # Zustand store, hooks, search engine, and soundscapes
├── next.config.ts                 # Next.js configuration (static export, base paths)
├── package.json                   # Dependencies and scripts
└── tsconfig.json                  # TypeScript compiler configuration
```

---

## Quick Start & Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 20.9 and [Bun](https://bun.sh/) 1.3.14 for the full test suite. CI uses Node 24.22.3.

### 1. Clone the Repository

```bash
git clone https://github.com/Pushyanth02/Dungeoncore-Necromancer.git
cd Dungeoncore-Necromancer
```

### 2. Install Dependencies

Using **Bun** (recommended):
```bash
bun install
```

Using **npm**:
```bash
npm install
```

### 3. Start the Development Server

```bash
bun run dev
# or: npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build and test

```bash
# Run ESLint check
bun run lint

bun run test
bun run build
bunx playwright install chromium
bun run test:e2e
```

---

### Local verification and rollback

Serve the root export with `bun tests/serve.ts` and open http://127.0.0.1:4173/.
The production HTML for each chapter lives at `/read/01/` through `/read/63/`.
Old links such as `#ch=4` still work. For a project subpath set
`NEXT_PUBLIC_BASE_PATH=/Dungeoncore-Necromancer` for both build and test commands.
Use `CHROMIUM_PATH` to select an existing Chromium executable when testing locally.

Before releasing, retain the last working export for the same base path.
If navigation or saves regress, restore that export and preserve both versions of the browser data.
The previous version reads its original save and cannot see newer v2 edits.

## Deployment to GitHub Pages

This project is configured for automated, zero-configuration static deployment to **GitHub Pages** via GitHub Actions.

### How It Works

1. When changes are pushed to the `main` branch, `.github/workflows/deploy.yml` triggers automatically.
2. The workflow installs dependencies via Bun, executes `actions/configure-pages@v5` to determine the repository base path, and runs `bun run build`.
3. Next.js statically exports the application to the `out/` directory with `output: "export"`.
4. A `.nojekyll` file is verified in `out/` so GitHub Pages serves `_next/` static bundles without interference.
5. Playwright checks the actual Pages export before upload and deployment. The root build, test suite and lint must also pass.

### Enabling GitHub Pages in Your Repository

1. On GitHub, navigate to your repository's **Settings** tab.
2. Under **Code and automation**, click **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. Push to `main` or manually trigger the **Deploy to GitHub Pages** workflow under the **Actions** tab.

---

## Architecture & Design Principles

- **Local reading data** — Each reader has its own Zustand store. The browser imports version 1 saves once and keeps the original key. Bookmarks and positions use separate chapter keys. Blocked storage enables session-only reading.
- **Zero Asset Audio**: Ambient audio relies completely on Web Audio oscillators, biquad filters, and procedural impulse responses, keeping bundle size minimal and avoiding external asset network requests.
- **Isolated Asset Resolution**: All static asset references pass through `asset(path)` from `src/lib/asset.ts`, which automatically handles root-domain deployments as well as subpath-hosted GitHub Pages (`https://<user>.github.io/<repo>/`).
- **Separation of Concerns**: Narrative prose, character codex, chronology data, and system settings exist as pure typed data models in `src/lib/story-data.ts`, decoupled from React presentation components.

---

## Contributing

Contributions, bug reports, and suggestions are welcome! Please check [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md) for contribution guidelines, branch conventions, and development workflows.

---

## License

This project is open source and available under the [MIT License](./LICENSE).
