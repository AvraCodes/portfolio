"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type { RunningHead } from "./Header";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const MOTION = "(prefers-reduced-motion: no-preference)";
const PHONE = "(max-width: 767px)";

// Browser Back returns to a page that was already read: show it as it was left, without replaying entrances.
let shownPath = "";
let returning = false;
let slide = 0;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => { returning = location.pathname !== shownPath; });
}

// One component per page wires every scroll effect from data attributes in the server-rendered markup:
//   data-head="Name" [data-dark]   running head + header colour while the section is under the header
//   data-reveal="lines" | "rise"     text rising out of a line mask / a short rise
//   data-plate                       image wipe + settle, with data-parallax inside for drift
//   data-develop                     screenshot develops from grayscale to colour
//   .spread / .spread__in            stacked feature spreads (desktop)
// Content is fully visible without JS; every effect only starts from a hidden state once JS runs.
export function Motion({ dock = false }: { dock?: boolean }) {
  useGSAP(() => {
    const hdr = document.querySelector<HTMLElement>(".hdr");
    const hdrH = () => hdr?.offsetHeight ?? 56;
    const seen = returning;
    returning = false;
    shownPath = location.pathname;
    const features = document.querySelector<HTMLElement>(".features");
    if (seen && features) features.scrollTo({ left: slide, behavior: "instant" });

    // Running head: whichever section sits under the header names the page.
    gsap.utils.toArray<HTMLElement>("[data-head]").forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: () => `top ${hdrH()}`,
        end: () => `bottom ${hdrH()}`,
        onToggle: (s) => {
          if (!s.isActive) return;
          const detail: RunningHead = { name: el.dataset.head ?? "", dark: el.hasAttribute("data-dark") };
          window.dispatchEvent(new CustomEvent("runninghead", { detail }));
        },
      });
    });

    // Screenshots develop once they reach the reading line (CSS transitions the filter).
    gsap.utils.toArray<HTMLElement>("[data-develop]").forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: () => el.classList.add("is-dev") });
    });

    const mm = gsap.matchMedia();

    // No `once` on timelines: when a page opens part-way down they would remove themselves while GSAP is
    // looping over its triggers, which throws. Without it they still play a single time.
    if (!seen) mm.add(MOTION, () => {
      // A flick outruns a slow reveal, so phones start sooner and finish faster.
      const phone = window.matchMedia(PHONE).matches;
      const pace = phone ? 0.6 : 1;
      const from = (start: number) => `top ${phone ? 98 : start}%`;

      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: pace,
              ease: "expo.out",
              stagger: 0.08 * pace,
              scrollTrigger: { trigger: el, start: from(88), once: true },
            }),
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="rise"]').forEach((el) => {
        gsap.from(el, {
          y: 24,
          autoAlpha: 0,
          duration: 0.9 * pace,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: from(90), once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".sec__title, .case__label").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(0 100% 0 0)", duration: 0.85 * pace, ease: "power3.out",
          scrollTrigger: { trigger: el, start: from(92), once: true },
        });
      });

      const calendar = document.getElementById("github");
      if (calendar) {
        gsap.from(calendar.querySelectorAll("[data-week]"), {
          y: 9, opacity: 0, stagger: 0.009, duration: 0.45,
          scrollTrigger: { trigger: calendar, start: "top 80%", once: true },
        });
      }

      const mark = document.querySelector(".about__mark path");
      if (mark) {
        gsap.fromTo(mark, { strokeDasharray: 1, strokeDashoffset: 1 }, {
          // GSAP rounds px values, and a 0 to 1 dash has no whole steps to draw through.
          strokeDashoffset: 0, autoRound: false, duration: 1.65, ease: "power2.inOut",
          scrollTrigger: { trigger: mark, start: "top 90%", once: true },
        });
      }

      const credits = document.querySelector(".credits");
      if (credits) {
        gsap.from(credits.children, {
          opacity: 0, y: 12, duration: .6, stagger: .09,
          scrollTrigger: { trigger: credits, start: "top 95%", once: true },
        });
      }

      const river = document.querySelector(".corr__river");
      if (river) {
        gsap.fromTo(river, { "--ripples": 0 }, {
          "--ripples": 1, ease: "none",
          scrollTrigger: { trigger: river, start: "top bottom", end: "bottom 96%", scrub: true },
        });
        gsap.from(river.querySelector("[data-birds]"), {
          x: -75, y: 24, opacity: 0, duration: 2, ease: "power2.out",
          scrollTrigger: { trigger: river, start: "top bottom" },
        });
        gsap.from(river.querySelector("[data-ferry]"), {
          x: -145, ease: "none",
          scrollTrigger: { trigger: river, start: "top bottom", end: "bottom 90%", scrub: 0.6 },
        });
      }

      // The print assembles once, with no pointer tracking or idle loop.
      gsap.utils.toArray<HTMLElement>(".project-print").forEach((print) => {
        // On phones the feature prints swipe sideways and play their gesture instead (below).
        if (phone && features?.contains(print)) return;
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: print, start: "top 87%" },
          defaults: { duration: 1, ease: "power3.out" },
        });
        timeline.from(print, { opacity: 0, y: 16, duration: 0.6 });
        const part = (selector: string, vars: gsap.TweenVars) => {
          const targets = print.querySelectorAll(selector);
          if (targets.length) timeline.from(targets, vars, 0.12);
        };
        part("[data-voice]", { x: -80, opacity: 0 });
        part("[data-lift]", { y: 75, opacity: 0 });
        part("[data-line]", { opacity: 0, stagger: 0.016 });
        part("[data-iris]", { scale: 0.6, transformOrigin: "50% 50%" });
        part("[data-flight]", { y: 90, opacity: 0 });
        part("[data-step]", { opacity: 0, stagger: 0.04, duration: 0.5 });
      });

      gsap.utils.toArray<HTMLElement>("[data-plate]").forEach((el) => {
        const img = el.querySelector("img, svg");
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 88%" } })
          .fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          )
          .from(img, { scale: 1.2, duration: 1.5, ease: "expo.out" }, 0.1);
      });
    });

    // Effects tied to the scroll position run on every visit.
    mm.add(MOTION, () => {
      const about = document.getElementById("letter");
      const story = about?.querySelector(".about__copy");
      if (about && story) {
        // One sequence across paragraphs so the next thought waits for the last word.
        const { words } = SplitText.create(story.querySelectorAll("p"), {
          type: "words", tag: "span", aria: "none",
        });
        gsap.from(words, {
          opacity: 0.22,
          ease: "none",
          duration: 5,
          stagger: 1,
          scrollTrigger: {
            trigger: story,
            start: "top 85%",
            // Finish by the About anchor, or on phones as the final line reaches a comfortable reading height.
            end: () => {
              const bottom = story.getBoundingClientRect().bottom - about.getBoundingClientRect().top;
              return `bottom ${Math.min(bottom, window.innerHeight * 0.68)}px`;
            },
            scrub: true,
          },
        });
      }

      const cover = document.querySelector(".cover__body");
      if (cover) {
        gsap.timeline({ scrollTrigger: { trigger: cover, start: "top top", end: "bottom top", scrub: true } })
          .to(cover.querySelector(".waves--back"), { yPercent: -5, ease: "none" }, 0)
          .to(cover.querySelector(".waves--return"), { yPercent: -2, ease: "none" }, 0)
          .to(cover.querySelector(".ribbon"), { scaleY: 1.12, transformOrigin: "right bottom", ease: "none" }, 0);
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    // Touch has no hover, so each print plays its gesture (print-motion.css) as it scrolls or swipes into view.
    mm.add(`${MOTION} and ${PHONE}`, () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => e.target.toggleAttribute("data-exhibit", e.isIntersecting));
      }, { threshold: 0.6 });
      document.querySelectorAll(".spread, .contents__list li").forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    });

    // Feature spreads stack: the outgoing spread recedes and dims as the next one slides over it.
    mm.add(`${MOTION} and (min-width: 1024px) and (min-height: 700px)`, () => {
      const spreads = gsap.utils.toArray<HTMLElement>(".spread");
      spreads.forEach((s, i) => {
        const next = spreads[i + 1];
        if (!next) return;
        gsap
          .timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
          .to(s.querySelector(".spread__in"), { scale: 0.92, yPercent: -4, ease: "none" }, 0)
          .to(s.querySelector(".spread__shade"), { opacity: 0.3, ease: "none" }, 0);
      });
    });

    // The cover masthead shrinks along a straight path into the header wordmark as you scroll.
    if (dock && hdr) {
      mm.add(`${MOTION} and (min-width: 768px)`, () => {
        const mast = document.querySelector<HTMLElement>(".mast");
        const mark = hdr.querySelector<HTMLElement>(".wordmark");
        if (!mast || !mark) return;
        const travel = () => window.innerHeight * 0.6;
        const page = (el: HTMLElement) => {
          let x = 0;
          let y = 0;
          for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
            x += e.offsetLeft;
            y += e.offsetTop;
          }
          return { x, y };
        };
        gsap.to(mast, {
          x: () => mark.getBoundingClientRect().left - page(mast).x,
          y: () => mark.getBoundingClientRect().top - page(mast).y + travel(),
          scale: () => mark.offsetWidth / mast.offsetWidth,
          transformOrigin: "0 0",
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: () => travel(),
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (s) => hdr.classList.toggle("is-docked", s.progress > 0.995),
          },
        });
        return () => hdr.classList.remove("is-docked");
      });
    }

    // ScrollTrigger can't see through position: sticky, so spreads un-stick while it measures.
    const root = document.documentElement;
    const unstick = () => root.classList.add("measuring");
    const restick = () => root.classList.remove("measuring");
    ScrollTrigger.addEventListener("refreshInit", unstick);
    ScrollTrigger.addEventListener("refresh", restick);

    // Webfonts change line breaks and heights; measure again once they're in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      slide = features?.scrollLeft ?? slide;
      ScrollTrigger.removeEventListener("refreshInit", unstick);
      ScrollTrigger.removeEventListener("refresh", restick);
      restick();
    };
  });

  return null;
}
