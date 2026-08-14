"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { BOOT } from "@/lib/story-data";
import { prefersReduced } from "@/lib/dungeoncore/utils";

/**
 * Boot — the opening "typing" sequence. Click anywhere to skip the typing
 * and dismiss. Honors prefers-reduced-motion (shows all lines instantly).
 */
export function Boot({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [hide, setHide] = useState(false);
  const [allShown, setAllShown] = useState(false);
  const timers = useRef<number[]>([]);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const reduced = prefersReduced();
    if (reduced) {
      // reduced-motion: show all boot lines instantly on mount
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time instant render for reduced-motion users
      setCount(BOOT.length);
      setAllShown(true);
      return;
    }
    let i = 0;
    const step = () => {
      i += 1;
      setCount(i);
      if (i < BOOT.length) {
        const delay = 240 + Math.random() * 170;
        const t = window.setTimeout(step, delay);
        timers.current.push(t);
      } else {
        setAllShown(true);
      }
    };
    const t0 = window.setTimeout(step, 450);
    timers.current.push(t0);
    // Capture the ref value so the cleanup clears exactly the timers scheduled
    // by this effect run, even if timers.current is mutated later.
    const scheduled = timers.current;
    return () => scheduled.forEach((t) => window.clearTimeout(t));
  }, []);

  const dismiss = useCallback(() => {
    if (!allShown) {
      /* finish typing instantly, then wait for another click */
      timers.current.forEach((t) => window.clearTimeout(t));
      setCount(BOOT.length);
      setAllShown(true);
      return;
    }
    timers.current.forEach((t) => window.clearTimeout(t));
    setHide(true);
    window.setTimeout(() => doneRef.current(), 800);
  }, [allShown]);

  return (
    <div
      className={`boot${hide ? " hide" : ""}`}
      role="dialog"
      aria-label="Opening sequence — click to continue"
      onClick={dismiss}
      style={{ cursor: "pointer" }}
    >
      <div className="boot__emblem" aria-hidden="true">
        <img
          src={asset("/icon.svg")}
          alt=""
          className="boot__icon-img"
          width={72}
          height={72}
        />
      </div>
      <div className="boot__content" aria-hidden="true">
        {BOOT.slice(0, count).map((line, i) => (
          <div
            className="boot__line"
            key={i}
            dangerouslySetInnerHTML={{
              __html:
                line + (i === count - 1 ? '<span class="boot__cursor"></span>' : ""),
            }}
          />
        ))}
      </div>
      {allShown && (
        <div className="boot__enter">
          <span className="boot__enter-text">Enter the archive</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 3v8M4 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
}
