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
 * The six soundscapes are distinct, high-quality, and distortion-free:
 * different root frequencies, harmonious chords, crystal-clear timbres,
 * and carefully calibrated gain staging suited to the Dungeoncore atmosphere.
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
  /** Detune spread in cents across the harmonic stack — 0 = pure, higher = chorused */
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
    mood: "Submarine Drone · Arc I",
    root: 55, // A1
    harmonics: [1, 1.5, 2, 3, 4],
    wave: "sine",
    lfo: 0.05,
    filterCutoff: 1000,
    detuneSpread: 3,
    lfoDepth: 0.35,
    reverb: 0.4,
    noise: { gain: 0.008, filterCutoff: 600 },
  },
  {
    id: "ancient-stone",
    title: "Ancient Stone",
    mood: "Meditative Vault · Arc I–II",
    root: 65.41, // C2
    harmonics: [1, 1.25, 1.5, 2, 2.5],
    wave: "triangle",
    lfo: 0.06,
    filterCutoff: 850,
    detuneSpread: 2,
    lfoDepth: 0.25,
    reverb: 0.45,
  },
  {
    id: "the-procession",
    title: "The Iron Procession",
    mood: "Dark Cadence · Arc II–III",
    root: 49, // G1
    harmonics: [1, 1.2, 1.5, 2, 3],
    wave: "triangle",
    lfo: 0.12,
    filterCutoff: 700,
    detuneSpread: 4,
    lfoDepth: 0.4,
    reverb: 0.35,
    noise: { gain: 0.01, filterCutoff: 900 },
  },
  {
    id: "aether-resonance",
    title: "Aether Resonance",
    mood: "Shimmering · Arc III–IV",
    root: 58.27, // A#1 / Bb1
    harmonics: [1, 1.333, 1.5, 2, 2.667, 3],
    wave: "sine",
    lfo: 0.08,
    filterCutoff: 1400,
    detuneSpread: 5,
    lfoDepth: 0.35,
    reverb: 0.55,
  },
  {
    id: "cosmic-drift",
    title: "Cosmic Drift",
    mood: "Cinematic Void · Arc V–VI",
    root: 41.2, // E1
    harmonics: [1, 1.5, 2, 3, 4, 5],
    wave: "sine",
    lfo: 0.04,
    filterCutoff: 1200,
    detuneSpread: 3,
    lfoDepth: 0.3,
    reverb: 0.5,
  },
  {
    id: "the-lullaby",
    title: "The Forgotten Lullaby",
    mood: "Ethereal Echoes · Arc VII",
    root: 73.42, // D2
    harmonics: [1, 1.2, 1.5, 1.8, 2, 2.4],
    wave: "triangle",
    lfo: 0.09,
    filterCutoff: 1600,
    detuneSpread: 4,
    lfoDepth: 0.4,
    reverb: 0.6,
  },
];
