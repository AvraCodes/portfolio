"use client";

import { useSyncExternalStore } from "react";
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
