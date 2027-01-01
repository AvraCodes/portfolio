"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, useGSAP };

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
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const media = matchMedia(QUERY);
  listeners.add(listener);
  media.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", listener);
  };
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
