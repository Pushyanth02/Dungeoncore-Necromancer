"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SOUNDSCAPES, type Soundscape } from "@/lib/dungeoncore/soundscapes";

/**
 * MusicPlayer — generative ambient soundscape engine using the Web Audio API.
 *
 * No external audio files. Each soundscape is synthesized from layered
 * oscillators with per-harmonic lowpass filtering and LFO amplitude
 * modulation, routed through a master compressor/limiter and convolver
 * reverb for warmth, clarity, and spatial depth.
 *
 * KEY ENHANCEMENTS:
 * - Robust AudioContext lifecycle handling (resumes on user interaction, recreates if closed).
 * - Smooth crossfade track switching (fade-out old + fade-in new) without interruptions or leaks.
 * - Clean master volume gain staging to prevent volume compounding.
 */

interface ActiveNodes {
  osc: OscillatorNode[];
  gain: GainNode[];
  lfo: OscillatorNode[];
  lfoGains: GainNode[];
  filter: BiquadFilterNode[];
  master: GainNode;
  noiseSource?: AudioBufferSourceNode;
  noiseGain?: GainNode;
  noiseFilter?: BiquadFilterNode;
}

/** Generate a short noise buffer for the texture bed. */
function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 2);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

/** Generate a convolver impulse response for reverb (exponential decay). */
function createImpulseResponse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
  const rate = ctx.sampleRate;
  const len = Math.max(1, Math.floor(rate * duration));
  const impulse = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
  }
  return impulse;
}

export function MusicPlayer() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [expanded, setExpanded] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<ActiveNodes | null>(null);
  const masterChainRef = useRef<{
    compressor: DynamicsCompressorNode;
    reverb: ConvolverNode;
    reverbGain: GainNode;
    dryGain: GainNode;
    output: GainNode;
  } | null>(null);

  const current = SOUNDSCAPES[currentIdx];

  /** Ensure AudioContext is initialized and active */
  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;

    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      audioCtxRef.current = new AC();
      masterChainRef.current = null; // Recreate master chain for new context
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => { /* handled on user gesture */ });
    }
    return ctx;
  }, []);

  /** Lazily create the shared master chain (compressor + reverb). */
  const getMasterChain = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return null;
    if (masterChainRef.current) return masterChainRef.current;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 6;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.01;
    compressor.release.value = 0.25;

    const reverb = ctx.createConvolver();
    reverb.buffer = createImpulseResponse(ctx, 3.5, 2.5);

    const reverbGain = ctx.createGain();
    reverbGain.gain.value = 0.5;

    const dryGain = ctx.createGain();
    dryGain.gain.value = 1;

    const output = ctx.createGain();
    output.gain.value = volume;

    // Routing: soundscape master → [dry → output] + [reverb → reverbGain → output]
    //                             → compressor → destination
    output.connect(compressor);
    compressor.connect(ctx.destination);
    reverb.connect(reverbGain);
    reverbGain.connect(output);
    dryGain.connect(output);

    masterChainRef.current = { compressor, reverb, reverbGain, dryGain, output };
    return masterChainRef.current;
  }, [getAudioContext, volume]);

  /** Fade out and stop the currently active soundscape nodes. */
  const fadeOutNodes = useCallback((nodes: ActiveNodes, fadeSeconds: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === "closed") return;
    const now = ctx.currentTime;
    try {
      nodes.master.gain.cancelScheduledValues(now);
      nodes.master.gain.setValueAtTime(Math.max(0.0001, nodes.master.gain.value), now);
      nodes.master.gain.linearRampToValueAtTime(0.0001, now + fadeSeconds);
    } catch {
      /* ignore audio param errors */
    }

    window.setTimeout(() => {
      nodes.osc.forEach((o) => { try { o.stop(); o.disconnect(); } catch { /* ignore */ } });
      nodes.gain.forEach((g) => { try { g.disconnect(); } catch { /* ignore */ } });
      nodes.lfo.forEach((l) => { try { l.stop(); l.disconnect(); } catch { /* ignore */ } });
      nodes.lfoGains.forEach((g) => { try { g.disconnect(); } catch { /* ignore */ } });
      nodes.filter.forEach((f) => { try { f.disconnect(); } catch { /* ignore */ } });
      try { nodes.master.disconnect(); } catch { /* ignore */ }
      if (nodes.noiseSource) { try { nodes.noiseSource.stop(); nodes.noiseSource.disconnect(); } catch { /* ignore */ } }
      if (nodes.noiseFilter) { try { nodes.noiseFilter.disconnect(); } catch { /* ignore */ } }
      if (nodes.noiseGain) { try { nodes.noiseGain.disconnect(); } catch { /* ignore */ } }
    }, Math.max(50, (fadeSeconds + 0.1) * 1000));
  }, []);

  /** Start a soundscape: create oscillators, filters, LFOs, route to master chain. */
  const startSoundscape = useCallback(
    (sc: Soundscape) => {
      const ctx = getAudioContext();
      if (!ctx) return;

      const chain = getMasterChain();
      if (!chain) return;

      // Clean up previous nodes if still active
      if (nodesRef.current) {
        fadeOutNodes(nodesRef.current, 0.4);
        nodesRef.current = null;
      }

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(1.0, now + 1.5);

      // Connect this soundscape's master to the shared dry + reverb sends
      master.connect(chain.dryGain);
      master.connect(chain.reverb);

      // Apply this soundscape's reverb send amount smoothly
      chain.reverbGain.gain.cancelScheduledValues(now);
      chain.reverbGain.gain.setValueAtTime(chain.reverbGain.gain.value, now);
      chain.reverbGain.gain.linearRampToValueAtTime(sc.reverb, now + 0.5);

      const osc: OscillatorNode[] = [];
      const gain: GainNode[] = [];
      const lfo: OscillatorNode[] = [];
      const lfoGains: GainNode[] = [];
      const filter: BiquadFilterNode[] = [];

      sc.harmonics.forEach((h, i) => {
        const freq = sc.root * h;

        // Per-harmonic lowpass filter for warmth
        const f = ctx.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = sc.filterCutoff;
        f.Q.value = 0.7;

        const o = ctx.createOscillator();
        o.type = sc.wave;
        o.frequency.value = freq;
        // Spread detune symmetrically for chorusing / unease
        const detuneAmt = sc.detuneSpread > 0
          ? (i - (sc.harmonics.length - 1) / 2) * (sc.detuneSpread / Math.max(1, sc.harmonics.length - 1)) * 2
          : 0;
        o.detune.value = detuneAmt;

        const g = ctx.createGain();
        const baseGain = 0.3 / (i + 1);
        g.gain.value = baseGain;

        // LFO for slow amplitude modulation
        const l = ctx.createOscillator();
        l.type = "sine";
        l.frequency.value = sc.lfo * (1 + i * 0.3);
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = baseGain * sc.lfoDepth;
        l.connect(lfoGain);
        lfoGain.connect(g.gain);

        o.connect(f);
        f.connect(g);
        g.connect(master);
        o.start();
        l.start();

        osc.push(o);
        gain.push(g);
        lfo.push(l);
        lfoGains.push(lfoGain);
        filter.push(f);
      });

      // Optional noise bed for texture
      let noiseSource: AudioBufferSourceNode | undefined;
      let noiseGain: GainNode | undefined;
      let noiseFilter: BiquadFilterNode | undefined;
      if (sc.noise) {
        noiseSource = ctx.createBufferSource();
        noiseSource.buffer = createNoiseBuffer(ctx);
        noiseSource.loop = true;
        noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = "lowpass";
        noiseFilter.frequency.value = sc.noise.filterCutoff;
        noiseGain = ctx.createGain();
        noiseGain.gain.value = sc.noise.gain;
        noiseSource.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(master);
        noiseSource.start();
      }

      nodesRef.current = { osc, gain, lfo, lfoGains, filter, master, noiseSource, noiseGain, noiseFilter };
    },
    [getAudioContext, getMasterChain, fadeOutNodes]
  );

  /** Stop everything (used by pause button and unmount). */
  const stopAll = useCallback(() => {
    const nodes = nodesRef.current;
    if (nodes) {
      fadeOutNodes(nodes, 1.0);
      nodesRef.current = null;
    }
  }, [fadeOutNodes]);

  const togglePlay = useCallback(() => {
    if (playing) {
      stopAll();
      setPlaying(false);
    } else {
      startSoundscape(current);
      setPlaying(true);
    }
  }, [playing, current, startSoundscape, stopAll]);

  /**
   * Switch track with crossfade.
   * When playing: fade out old (0.6s), change index, auto-start effect fades in new track.
   * When not playing: change index silently.
   */
  const switchTrack = useCallback(
    (direction: number) => {
      const newIdx =
        (currentIdx + direction + SOUNDSCAPES.length) % SOUNDSCAPES.length;
      if (!playing) {
        setCurrentIdx(newIdx);
        return;
      }
      const oldNodes = nodesRef.current;
      if (oldNodes) {
        fadeOutNodes(oldNodes, 0.6);
        nodesRef.current = null;
      }
      setCurrentIdx(newIdx);
    },
    [playing, currentIdx, fadeOutNodes]
  );

  const playingRef = useRef(playing);
  const startRef = useRef(startSoundscape);
  useEffect(() => { playingRef.current = playing; }, [playing]);
  useEffect(() => { startRef.current = startSoundscape; }, [startSoundscape]);

  /* Auto-start when currentIdx changes and we're playing (crossfade in). */
  useEffect(() => {
    if (!playingRef.current || !current) return;
    const t = window.setTimeout(
      () => startRef.current(current),
      80
    );
    return () => window.clearTimeout(t);
  }, [currentIdx, current]);

  /* Volume change — update the master chain output gain smoothly. */
  useEffect(() => {
    const chain = masterChainRef.current;
    if (chain && audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      const now = audioCtxRef.current.currentTime;
      chain.output.gain.cancelScheduledValues(now);
      chain.output.gain.setTargetAtTime(volume, now, 0.1);
    }
  }, [volume]);

  /* Cleanup on unmount. */
  useEffect(() => {
    return () => {
      stopAll();
      if (audioCtxRef.current) {
        try { audioCtxRef.current.close(); } catch { /* ignore */ }
      }
    };
  }, [stopAll]);

  return (
    <div className={`music-player${expanded ? " expanded" : ""}`}>
      <button
        className="music-player__toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? "Collapse music player" : "Expand music player"}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M5 3v10l4-2 4 2V3H5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </button>
      {expanded && (
        <div className="music-player__body">
          <div className="music-player__info">
            <div className="music-player__title">{current?.title}</div>
            <div className="music-player__mood">{current?.mood}</div>
          </div>
          <div className="music-player__controls">
            <button onClick={() => switchTrack(-1)} aria-label="Previous track" className="music-player__btn">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M11 3L5 8l6 5V3z" fill="currentColor" />
                <rect x="3" y="3" width="1.5" height="10" fill="currentColor" />
              </svg>
            </button>
            <button onClick={togglePlay} aria-label={playing ? "Pause" : "Play"} className="music-player__btn music-player__btn--play">
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="4" y="3" width="3" height="10" fill="currentColor" />
                  <rect x="9" y="3" width="3" height="10" fill="currentColor" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 3v10l9-5L4 3z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button onClick={() => switchTrack(1)} aria-label="Next track" className="music-player__btn">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5 3v10l6-5-6-5z" fill="currentColor" />
                <rect x="11.5" y="3" width="1.5" height="10" fill="currentColor" />
              </svg>
            </button>
          </div>
          <input
            type="range"
            min="0"
            max="0.6"
            step="0.02"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="music-player__volume"
            aria-label="Volume"
          />
        </div>
      )}
    </div>
  );
}
