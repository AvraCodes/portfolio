"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/motion";
import { awake, currentSynth, pause, play, setSound, useSound, wake } from "@/lib/sound";

const TARGETS = "a, button, [role='switch'], input";

/** Only the switch: the phone menu covers the nav, so it has its own. */
export function SoundSwitch() {
  const on = useSound();
  return (
    <button className="nav-sound" type="button" aria-pressed={on} onClick={() => setSound(!on)}>
      <i aria-hidden="true"><b /><b /><b /><b /></i><span>Sound <span aria-hidden="true">{on ? "on" : "off"}</span></span>
    </button>
  );
}

/** The sound switch, and everything that makes a sound no matter where on the page it is. */
export function Sound() {
  const on = useSound();

  useEffect(() => {
    if (!on) return;
    const listeners = new AbortController(), { signal } = listeners;
    // Browsers wait for a real tap, click or key. A swipe or Esc does not count.
    const start = () => { if (!awake() && navigator.userActivation?.hasBeenActive !== false) wake().catch(() => setSound(false)); };
    addEventListener("pointerup", start, { signal });
    addEventListener("keydown", start, { signal });

    const target = (event: Event) => (event.target as Element).closest?.(TARGETS);
    addEventListener("pointerover", (event) => {
      if (event.pointerType === "mouse" && target(event) && !target(event)!.contains(event.relatedTarget as Node)) play("hover", event.clientX);
    }, { signal });
    addEventListener("click", (event) => { if (target(event)) play("press", event.clientX || undefined); }, { signal });
    addEventListener("input", () => play("tick"), { signal });
    document.addEventListener("visibilitychange", () => pause(document.hidden), { signal });

    let y = scrollY, chapter: string | undefined, calm = true;
    const tick = (_: number, ms: number) => {
      const synth = currentSynth();
      if (!synth) return;
      const speed = Math.abs(scrollY - y) / Math.max(ms, 8) * 1000;
      y = scrollY;
      if (speed > 0 || !calm) synth.wind(speed);
      calm = speed === 0;
      const now = document.documentElement.dataset.chapter ?? "case";
      if (now === chapter) return;
      if (chapter) synth.play("chapter");
      chapter = now;
      synth.chapter(now);
    };
    gsap.ticker.add(tick);
    return () => { listeners.abort(); gsap.ticker.remove(tick); };
  }, [on]);

  return <SoundSwitch />;
}
