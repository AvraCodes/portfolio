"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | undefined;

// Wheel scrolling eased by Lenis and driven by GSAP's ticker so ScrollTrigger stays in step.
// Touch keeps native scrolling, and reduced motion keeps the browser's own scroll.
export function SmoothScroll() {
  useEffect(() => {
    console.log("%cThe Data Issue", "font: italic 28px Didot, serif; color: #c8102e", "\nReading the source? You need to touch some grass too.");

    const scrollToHash = (hash: string) => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return false;
      // Measure un-stuck (see html.measuring): a sticky spread would report where it's stuck, not where it lives.
      const root = document.documentElement;
      root.classList.add("measuring");
      const top = el.getBoundingClientRect().top + window.scrollY;
      root.classList.remove("measuring");
      // On phones the features are a swipeable row, so bring the right one across too.
      el.closest(".features")?.scrollTo({ left: el.offsetLeft, behavior: lenis ? "smooth" : "auto" });
      if (lenis) lenis.scrollTo(top, { duration: 1.4 });
      else window.scrollTo({ top });
      return true;
    };

    // Same-page anchors: glide instead of jumping, and keep the URL in sync.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      if (!scrollToHash(url.hash)) return;
      e.preventDefault();
      e.stopPropagation();
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    let cleanupLenis = () => {};
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const l = new Lenis({ lerp: 0.1, autoRaf: false, stopInertiaOnNavigate: true });
      lenis = l;
      l.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => l.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      cleanupLenis = () => {
        gsap.ticker.remove(raf);
        l.destroy();
        lenis = undefined;
      };
    }

    return () => {
      document.removeEventListener("click", onClick, true);
      cleanupLenis();
    };
  }, []);

  return null;
}
