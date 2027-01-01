"use client";

import { useSyncExternalStore } from "react";
import type { createSynth, Shot } from "./synth";

// Off until the visitor turns it on. The choice lasts between visits, but browsers only allow sound after a click or a key.
const KEY = "sound";
const listeners = new Set<() => void>();
let on: boolean | undefined, context: AudioContext | undefined, sleep = 0;
let synth: ReturnType<typeof createSynth> | undefined;

export function soundOn() {
  if (on === undefined) {
    try { on = localStorage.getItem(KEY) === "on"; } catch { on = false; }
  }
  return on;
}

/** Call this from a click or a key press. */
export async function wake() {
  clearTimeout(sleep);
  context ??= new AudioContext();
  context.resume();
  synth ??= (await import("./synth")).createSynth(context);
  synth.level(soundOn() ? 1 : 0);
  return synth;
}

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
export const pause = (hidden: boolean) => { if (on) context?.[hidden ? "suspend" : "resume"](); };

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
export const useSound = () => useSyncExternalStore(subscribe, soundOn, () => false);
