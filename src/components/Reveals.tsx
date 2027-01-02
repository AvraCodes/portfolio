"use client";

import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP, useMotion } from "@/lib/motion";

gsap.registerPlugin(SplitText);

/**
 * Plays every [data-reveal] on the page once, as it scrolls in. Nothing is hidden before this has loaded,
 * and text is split only while it moves, so the page stays plain text for readers and search.
 */
export function Reveals() {
  const motion = useMotion();

  useGSAP((_, contextSafe) => {
    if (!motion) return;
    const quick = innerWidth < 1024 ? 0.74 : 1;
    const play: Record<string, (el: HTMLElement) => void> = {
      chars(el) {
        const split = SplitText.create(el, { type: "lines,words,chars", mask: "lines" });
        gsap.from(split.chars, { yPercent: 110, duration: 1.15 * quick, stagger: Math.min(0.03, 0.7 / split.chars.length), ease: "expo.out", onComplete: () => split.revert() });
      },
      words(el) {
        const split = SplitText.create(el, { type: "words", aria: "none" });
        gsap.from(split.words, { yPercent: 60, opacity: 0, filter: "blur(3px)", duration: 0.9 * quick, stagger: Math.min(0.035, 0.6 / split.words.length), ease: "expo.out", onComplete: () => split.revert() });
      },
      rows(el) {
        gsap.from(el.children, { y: 16, opacity: 0, duration: 0.95 * quick, stagger: Math.min(0.06, 0.5 / el.children.length), ease: "expo.out", clearProps: "transform,opacity" });
      },
      clip(el) {
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut", clearProps: "clipPath" });
      },
      marks() {}, // CSS does the sweep once data-in is set
    };

    const show = (el: HTMLElement) => { el.dataset.in = ""; el.style.opacity = ""; };
    const start = contextSafe!((el: HTMLElement) => play[el.dataset.reveal!](el)); // so that switching motion off also undoes these
    const items = gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-in])").filter((el) => {
      if (el.getBoundingClientRect().bottom > 0) return true;
      show(el); // already scrolled past
      return false;
    });
    const seen = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        seen.unobserve(target);
        show(target as HTMLElement);
        if (!document.documentElement.hasAttribute("data-skimming")) start(target as HTMLElement); // no waiting for words while flying past
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    for (const el of items) {
      if (el.dataset.reveal !== "marks") el.style.opacity = "0";
      seen.observe(el);
    }
    return () => { seen.disconnect(); items.forEach(show); };
  }, { dependencies: [motion], revertOnUpdate: true });

  return null;
}
