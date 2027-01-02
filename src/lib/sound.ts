"use client";

import { useSyncExternalStore } from "react";
import type { createSynth, Shot } from "./synth";

// Off until the visitor turns it on. The choice lasts between visits, but browsers only allow sound after a click or a key.
const KEY = "sound";
const listeners = new Set<() => void>();
let on: boolean | undefined, held = false, context: AudioContext | undefined, sleep = 0;
let synth: ReturnType<typeof createSynth> | undefined, loading: Promise<ReturnType<typeof createSynth>> | undefined;

function soundOn() {
  if (on === undefined) {
    try { on = localStorage.getItem(KEY) === "on"; } catch { on = false; }
  }
  return on;
}

/** Call this from a click or a key press. */
export async function wake() {
  clearTimeout(sleep);
  const ctx = (context ??= new AudioContext());
  ctx[held ? "suspend" : "resume"]();
  loading ??= import("./synth").then(({ createSynth }) => (synth = createSynth(ctx)));
  try {
    const ready = await loading;
    ready.level(soundOn() ? 1 : 0);
    return ready;
  } catch (error) {
    loading = undefined; // so the next try loads it again
    throw error;
  }
}

export const awake = () => context?.state === "running";

export function setSound(value: boolean) {
  on = value;
  try { localStorage.setItem(KEY, value ? "on" : "off"); } catch { /* storage blocked: the choice lasts for this page only */ }
  listeners.forEach((listener) => listener());
  if (value) wake().then((ready) => ready.play("on"), () => setSound(false));
  else {
    synth?.level(0);
    sleep = window.setTimeout(() => context?.suspend(), 800);
  }
}

export const currentSynth = () => (on ? synth : undefined);

/** Does nothing while sound is off. `x` is a place on the screen. */
export const play = (shot: Shot, x = innerWidth / 2) => currentSynth()?.play(shot, (x / innerWidth) * 2 - 1);

/** Stops the sound in a hidden tab. */
export const pause = (hidden: boolean) => { if (on) context?.[hidden || held ? "suspend" : "resume"](); };

/** Keeps the site quiet while the film plays its own sound. */
export const hold = (value: boolean) => { held = value; pause(document.hidden); };

// The Back button can bring back a page from before the choice changed.
const restored = ({ persisted }: PageTransitionEvent) => {
  if (!persisted) return;
  on = undefined;
  if (!soundOn()) { synth?.level(0); context?.suspend(); }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  addEventListener("pageshow", restored);
  return () => { listeners.delete(listener); removeEventListener("pageshow", restored); };
};
export const useSound = () => useSyncExternalStore(subscribe, soundOn, () => false);
