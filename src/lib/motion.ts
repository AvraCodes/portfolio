"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };

// The visitor's choice wins over the system setting, and lasts between visits.
const KEY = "motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
let choice: string | null | undefined;

export function motionOn() {
  if (choice === undefined) {
    try { choice = localStorage.getItem(KEY); } catch { choice = null; }
  }
  return choice ? choice === "on" : !matchMedia(QUERY).matches;
}

export function setMotion(on: boolean) {
  choice = on ? "on" : "off";
  try { localStorage.setItem(KEY, choice); } catch { /* storage blocked: the choice lasts for this page only */ }
  notify();
}

// Everyone hears it in one go, so that React switches the whole page at once and the reader's place can be kept.
const notify = () => listeners.forEach((listener) => listener());
let media: MediaQueryList | undefined;

function subscribe(listener: () => void) {
  if (!media) {
    media = matchMedia(QUERY);
    media.addEventListener("change", notify);
  }
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export const useMotion = () => useSyncExternalStore(subscribe, motionOn, () => false);

/** Runs `step` every `ms`, but only while the element is on screen and motion is on. */
export function useLoop(ref: React.RefObject<HTMLElement | null>, ms: number, step: () => void) {
  const motion = useMotion();
  const latest = useRef(step);
  useEffect(() => { latest.current = step; });
  useEffect(() => {
    if (!motion) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => latest.current(), ms);
    });
    seen.observe(ref.current!);
    return () => { seen.disconnect(); clearInterval(timer); };
  }, [motion, ms, ref]);
}

/** Whether this much scrolling in one frame is too fast to read by: more than two screens a second. */
export const skims = (pixels: number, ms: number) => Math.abs(pixels) > innerHeight * Math.min(ms, 64) * 0.002;
