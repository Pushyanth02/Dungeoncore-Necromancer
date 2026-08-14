"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { BOOT } from "@/lib/story-data";
import { prefersReduced } from "@/lib/dungeoncore/utils";

/**
 * Boot — the opening cinematic landing sequence.
 * Centered layout with smooth atmospheric animations and line reveals.
 * Click anywhere or tap Enter to skip the typing and enter the archive.
 * Fully honors prefers-reduced-motion.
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
        const delay = 260 + Math.random() * 150;
        const t = window.setTimeout(step, delay);
        timers.current.push(t);
      } else {
        setAllShown(true);
      }
    };
    const t0 = window.setTimeout(step, 450);
    timers.current.push(t0);
    const scheduled = timers.current;
    return () => scheduled.forEach((t) => window.clearTimeout(t));
  }, []);

  const dismiss = useCallback(() => {
    if (!allShown) {
      /* finish typing instantly, then wait for next click or dismiss */
      timers.current.forEach((t) => window.clearTimeout(t));
      setCount(BOOT.length);
      setAllShown(true);
      return;
    }
    timers.current.forEach((t) => window.clearTimeout(t));
    setHide(true);
    window.setTimeout(() => doneRef.current(), 700);
  }, [allShown]);

  return (
    <div
      className={`boot${hide ? " hide" : ""}`}
      role="dialog"
      aria-label="Opening sequence — click to continue"
      onClick={dismiss}
    >
      <div className="boot__bg-glow" aria-hidden="true" />
      <div className="boot__inner">
        <div className="boot__emblem" aria-hidden="true">
          <img
            src={asset("/icon.svg")}
            alt="Dungeoncore Necromancer Emblem"
            className="boot__icon-img"
            width={76}
            height={76}
          />
        </div>
        <div className="boot__content" aria-hidden="true">
          {BOOT.slice(0, count).map((line, i) => (
            <div
              className="boot__line animate-fade-in"
              key={i}
              dangerouslySetInnerHTML={{
                __html:
                  line.includes("cursor")
                    ? line
                    : line + (i === count - 1 && !allShown ? '<span class="boot__cursor"></span>' : ""),
              }}
            />
          ))}
        </div>
        {allShown && (
          <div className="boot__enter" tabIndex={0} role="button" aria-label="Enter the archive">
            <span className="boot__enter-text">Enter the archive</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="boot__enter-arrow"
            >
              <path
                d="M8 3v8M4 8l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
