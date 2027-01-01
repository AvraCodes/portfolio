"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, useMotion } from "@/lib/motion";

export function SmoothScroll() {
  const motion = useMotion();

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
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
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick, false, true); // first in line, so everything else draws this frame's position
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motion]);

  return null;
}
