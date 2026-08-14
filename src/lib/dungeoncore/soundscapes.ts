/**
 * dungeoncore/soundscapes.ts
 *
 * Generative ambient soundscape definitions for the MusicPlayer.
 *
 * Each soundscape is a self-contained recipe: root frequency, harmonic
 * ratios, wave shape, modulation rate, filter character, and spatial
 * reverb amount. The Web Audio engine (in MusicPlayer.tsx) interprets
 * these into layered oscillators with per-harmonic lowpass filtering,
 * LFO amplitude modulation, a master compressor/limiter, and a
 * convolver reverb for spatial depth.
 *
 * The six soundscapes are designed to be audibly distinct — different
 * root frequencies, different harmonic densities, different timbres,
 * different modulation characters — while sharing a cohesive ambient
 * aesthetic suited to the Dungeoncore Necromancer atmosphere.
 */

export interface Soundscape {
  /** Unique id */
  id: string;
  /** Display name */
  title: string;
  /** Mood descriptor shown in the player */
  mood: string;
  /** Root frequency in Hz (the fundamental drone pitch) */
  root: number;
  /** Harmonic ratios above the root (1 = root, 2 = octave, 1.5 = fifth, etc.) */
  harmonics: number[];
  /** Oscillator type for the harmonic voices */
  wave: OscillatorType;
  /** LFO frequency in Hz for slow amplitude modulation (drift/swell) */
  lfo: number;
  /** Per-harmonic lowpass filter cutoff in Hz — lower = warmer/darker */
  filterCutoff: number;
  /** Detune spread in cents across the harmonic stack — 0 = pure, higher = chorused/unsettling */
  detuneSpread: number;
  /** LFO depth (0–1) — how much the LFO modulates each harmonic's gain */
  lfoDepth: number;
  /** Reverb send amount (0–1) — how much of the signal goes to the convolver */
  reverb: number;
  /** Optional: add a filtered noise bed for texture (wind, static, breath) */
  noise?: { gain: number; filterCutoff: number };
}

export const SOUNDSCAPES: Soundscape[] = [
  {
    id: "deep-blue",
    title: "The Deep Blue",
    mood: "Atmospheric · Submarine · Arc I",
    root: 55, // A1
    harmonics: [1, 1.5, 2, 3],
    wave: "sine",
    lfo: 0.08,
    filterCutoff: 800,
    detuneSpread: 4,
    lfoDepth: 0.35,
    reverb: 0.35,
  },
  {
    id: "ancient-stone",
    title: "Ancient Stone",
    mood: "Ambient · Meditative · Arc I–II",
    root: 65.4, // C2
    harmonics: [1, 1.25, 2, 2.5, 4],
    wave: "triangle",
    lfo: 0.06,
    filterCutoff: 600,
    detuneSpread: 2,
    lfoDepth: 0.25,
    reverb: 0.45,
  },
  {
    id: "the-procession",
    title: "The Procession",
    mood: "Tense · Marching · Arc II",
    root: 49, // G1
    harmonics: [1, 1.5, 2.01, 3, 4.02],
    wave: "sawtooth",
    lfo: 0.15,
    filterCutoff: 500,
    detuneSpread: 8,
    lfoDepth: 0.4,
    reverb: 0.3,
    noise: { gain: 0.015, filterCutoff: 1200 },
  },
  {
    id: "contradictions",
    title: "Contradictions",
    mood: "Uneasy · Detuned · Arc III",
    root: 58.27, // A♯1 — slightly sharp against the Deep Blue's A1
    harmonics: [1, 1.06, 1.5, 2.83, 4.24],
    wave: "triangle",
    lfo: 0.11,
    filterCutoff: 900,
    detuneSpread: 15,
    lfoDepth: 0.5,
    reverb: 0.4,
    noise: { gain: 0.02, filterCutoff: 2000 },
  },
  {
    id: "cosmic-drift",
    title: "Cosmic Drift",
    mood: "Cinematic · Vast · Arc V–VI",
    root: 41.2, // E1 — deep, vast
    harmonics: [1, 1.5, 2, 3, 4, 6],
    wave: "sine",
    lfo: 0.04,
    filterCutoff: 1200,
    detuneSpread: 3,
    lfoDepth: 0.3,
    reverb: 0.6,
  },
  {
    id: "the-lullaby",
    title: "The Lullaby",
    mood: "Ethereal · Melancholic · Arc VII",
    root: 73.42, // D2
    harmonics: [1, 1.2, 1.5, 2, 3],
    wave: "triangle",
    lfo: 0.12,
    filterCutoff: 1500,
    detuneSpread: 5,
    lfoDepth: 0.45,
    reverb: 0.55,
  },
];
