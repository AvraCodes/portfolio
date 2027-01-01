"use client";

import { useEffect, useLayoutEffect } from "react";
import Lenis from "lenis";
import { gsap, motionOn, useMotion } from "@/lib/motion";

export function SmoothScroll() {
  const motion = useMotion();

  useLayoutEffect(() => {
    // Not `motion`: that is always false on the first render, before the real setting is read.
    const root = document.documentElement, mode = motionOn() ? "on" : "off";
    if (root.dataset.motion !== mode) {
      // Pinned sections are shorter without motion, so keep the reader at the same place in the same section.
      const here = [...document.querySelectorAll("main > section")].findLast((el) => el.getBoundingClientRect().top <= innerHeight / 2);
      const before = here?.getBoundingClientRect();
      root.dataset.motion = mode;
      const after = here?.getBoundingClientRect();
      if (before && after) scrollBy({ top: after.top - before.top * (before.top < 0 ? after.height / before.height : 1), behavior: "instant" });
    }
  }, [motion]);

  useEffect(() => {
    if (!motion) return;
    const lenis = new Lenis({
      lerp: 0.1,
      anchors: { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) },
      respectReducedMotion: false, // useMotion already decided
      virtualScroll(data) {
        // A hard flick may run at most .75 of a screen ahead, so it cannot skip a whole scene.
        if (!data.event.type.includes("wheel")) return true;
        const ahead = (lenis.targetScroll - lenis.animatedScroll) * Math.sign(data.deltaY);
        // Never 0: Lenis ignores a zero delta and the browser would jump on its own.
        const room = Math.max(1, innerHeight * 0.75 - ahead);
        data.deltaY = Math.sign(data.deltaY) * Math.min(Math.abs(data.deltaY), room);
        return true;
      },
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick, false, true); // first in line, so everything else draws this frame's position
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motion]);

  return null;
}
