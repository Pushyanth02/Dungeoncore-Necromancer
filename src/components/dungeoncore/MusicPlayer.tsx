"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SOUNDSCAPES, type Soundscape } from "@/lib/dungeoncore/soundscapes";

/**
 * MusicPlayer — generative ambient soundscape engine using the Web Audio API.
 *
 * Synthesized in real-time from layered oscillators with per-harmonic lowpass
 * filtering and LFO amplitude modulation, routed through a normalized convolver
 * reverb and master dynamics compressor for lush, cinematic spatial depth.
 *
 * KEY FEATURES:
 * - 6 distinct, crystal-clear soundscapes without distortion or digital clipping.
 * - Calibrated gain staging for rich audibility across all playback devices.
 * - Smooth crossfade track switching and direct track selection.
 * - Robust AudioContext lifecycle handling.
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

/** Generate a short noise buffer for the atmospheric texture bed. */
function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 2);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

/**
 * Generate a normalized convolver impulse response for reverb (exponential decay).
 * Scaled with an attenuation coefficient to prevent convolver gain blowout/distortion.
 */
function createImpulseResponse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
  const rate = ctx.sampleRate;
  const len = Math.max(1, Math.floor(rate * duration));
  const impulse = ctx.createBuffer(2, len, rate);
  const scale = 0.075; // Attenuation to prevent digital clipping in ConvolverNode
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * scale;
    }
  }
  return impulse;
}

export function MusicPlayer() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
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

  const player = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!expanded) return;
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !player.current?.contains(event.target)) setExpanded(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        player.current?.querySelector("button")?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);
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

  /** Lazily create the shared master chain (reverb + compressor + output gain). */
  const getMasterChain = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return null;
    if (masterChainRef.current) return masterChainRef.current;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -8;
    compressor.knee.value = 8;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.2;

    const reverb = ctx.createConvolver();
    reverb.buffer = createImpulseResponse(ctx, 3.2, 2.4);

    const reverbGain = ctx.createGain();
    reverbGain.gain.value = 0.4;

    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.9;

    const output = ctx.createGain();
    output.gain.value = volume;

    // Routing: soundscape master -> dry + reverb -> output -> compressor -> destination
    dryGain.connect(output);
    reverb.connect(reverbGain);
    reverbGain.connect(output);
    output.connect(compressor);
    compressor.connect(ctx.destination);

    masterChainRef.current = { compressor, reverb, reverbGain, dryGain, output };
    return masterChainRef.current;
  }, [getAudioContext, volume]);

  /** Fade out and cleanly disconnect active soundscape nodes. */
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
      master.gain.linearRampToValueAtTime(1.0, now + 1.2);

      // Connect this soundscape's master to dry + reverb sends
      master.connect(chain.dryGain);
      master.connect(chain.reverb);

      // Apply soundscape reverb send amount smoothly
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

        // Per-harmonic lowpass filter for warmth & clarity
        const f = ctx.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = sc.filterCutoff;
        f.Q.value = 0.6;

        const o = ctx.createOscillator();
        o.type = sc.wave;
        o.frequency.value = freq;

        // Gentle stereo-width detuning
        const detuneAmt =
          sc.detuneSpread > 0
            ? (i - (sc.harmonics.length - 1) / 2) *
              (sc.detuneSpread / Math.max(1, sc.harmonics.length - 1)) *
              2
            : 0;
        o.detune.value = detuneAmt;

        const g = ctx.createGain();
        // Calibrated gain staging: rich harmonic body across all speakers
        const baseGain = 0.35 / (1 + i * 0.45);
        g.gain.value = baseGain;

        // LFO for slow ambient breathing modulation
        const l = ctx.createOscillator();
        l.type = "sine";
        l.frequency.value = sc.lfo * (1 + i * 0.25);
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

      // Optional subtle noise bed for atmosphere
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

      nodesRef.current = {
        osc,
        gain,
        lfo,
        lfoGains,
        filter,
        master,
        noiseSource,
        noiseGain,
        noiseFilter,
      };
    },
    [getAudioContext, getMasterChain, fadeOutNodes]
  );

  const pendingStart = useRef<number | undefined>(undefined);

  /** Stop playback cleanly */
  const stopAll = useCallback(() => {
    window.clearTimeout(pendingStart.current);
    const nodes = nodesRef.current;
    if (nodes) {
      fadeOutNodes(nodes, 0.8);
      nodesRef.current = null;
    }
  }, [fadeOutNodes]);

  const togglePlay = useCallback(async () => {
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") {
      await ctx.resume();
    }
    if (playing) {
      stopAll();
      setPlaying(false);
    } else {
      startSoundscape(current);
      setPlaying(true);
    }
  }, [playing, current, getAudioContext, startSoundscape, stopAll]);

  /** Switch track by offset */
  const switchTrack = useCallback(
    async (direction: number) => {
      const ctx = getAudioContext();
      if (ctx && ctx.state === "suspended") {
        await ctx.resume();
      }
      const newIdx = (currentIdx + direction + SOUNDSCAPES.length) % SOUNDSCAPES.length;
      if (!playing) {
        setCurrentIdx(newIdx);
        return;
      }
      const oldNodes = nodesRef.current;
      if (oldNodes) {
        fadeOutNodes(oldNodes, 0.5);
        nodesRef.current = null;
      }
      setCurrentIdx(newIdx);
    },
    [playing, currentIdx, getAudioContext, fadeOutNodes]
  );

  /** Select a specific track directly */
  const selectTrack = useCallback(
    async (idx: number) => {
      if (idx === currentIdx && playing) return;
      const ctx = getAudioContext();
      if (ctx && ctx.state === "suspended") {
        await ctx.resume();
      }
      if (!playing) {
        setCurrentIdx(idx);
        return;
      }
      const oldNodes = nodesRef.current;
      if (oldNodes) {
        fadeOutNodes(oldNodes, 0.5);
        nodesRef.current = null;
      }
      setCurrentIdx(idx);
    },
    [currentIdx, playing, getAudioContext, fadeOutNodes]
  );

  const playingRef = useRef(playing);
  const startRef = useRef(startSoundscape);
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);
  useEffect(() => {
    startRef.current = startSoundscape;
  }, [startSoundscape]);

  /* Auto-start when currentIdx changes and we're playing (crossfade in). */
  useEffect(() => {
    if (!playingRef.current || !current) return;
    pendingStart.current = window.setTimeout(() => {
      if (playingRef.current) startRef.current(current);
    }, 80);
    return () => window.clearTimeout(pendingStart.current);
  }, [currentIdx, current]);

  /* Volume change — smoothly update master output gain */
  useEffect(() => {
    const chain = masterChainRef.current;
    if (chain && audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      const now = audioCtxRef.current.currentTime;
      chain.output.gain.cancelScheduledValues(now);
      chain.output.gain.setTargetAtTime(volume, now, 0.08);
    }
  }, [volume]);

  /* Cleanup on unmount */
  useEffect(() => {
    return () => {
      stopAll();
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {
          /* ignore */
        }
      }
    };
  }, [stopAll]);

  return (
    <div ref={player} className={`music-player${expanded ? " expanded" : ""}`}>
      <button
        className="music-player__toggle" aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? "Collapse music player" : "Expand music player"}
        title={expanded ? "Collapse soundscapes" : "Open ambient soundscapes"}
      >
        <svg width="19" height="19" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M2 6v4M5 3v10M8 1v14M11 4v8M14 6v4"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {expanded && (
        <div className="music-player__body">
          <div className="music-player__info">
            <div className="music-player__title">{current?.title}</div>
            <div className="music-player__mood">{current?.mood}</div>
          </div>

          <div className="music-player__tracks" role="group" aria-label="Soundscape tracks">
            {SOUNDSCAPES.map((sc, i) => (
              <button
                key={sc.id}
                className={`music-player__track-pill${i === currentIdx ? " active" : ""}`}
                onClick={() => selectTrack(i)}
                aria-pressed={i === currentIdx} aria-label={`Select ${sc.title}`}
                title={sc.title}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="music-player__controls">
            <button
              onClick={() => switchTrack(-1)}
              aria-label="Previous track"
              className="music-player__btn"
              title="Previous soundscape"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M11 3L5 8l6 5V3z" fill="currentColor" />
                <rect x="3" y="3" width="1.5" height="10" fill="currentColor" />
              </svg>
            </button>
            <button
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="music-player__btn music-player__btn--play"
              title={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <svg width="19" height="19" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="4" y="3" width="3" height="10" fill="currentColor" />
                  <rect x="9" y="3" width="3" height="10" fill="currentColor" />
                </svg>
              ) : (
                <svg width="19" height="19" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 3v10l9-5L4 3z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button
              onClick={() => switchTrack(1)}
              aria-label="Next track"
              className="music-player__btn"
              title="Next soundscape"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5 3v10l6-5-6-5z" fill="currentColor" />
                <rect x="11.5" y="3" width="1.5" height="10" fill="currentColor" />
              </svg>
            </button>
          </div>

          <div className="music-player__volume-row">
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="music-player__vol-icon"
            >
              <path
                d="M3 6v4h3l4 3V3L6 6H3zM13 5a5 5 0 010 6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="music-player__volume"
              aria-label="Volume"
              title={`Volume: ${Math.round(volume * 100)}%`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
