import { gsap } from "@/lib/motion";

const CUTS = { identity: 1.85, role: 3.6, exit: 5.6 };
export const chapters = ["01 / 08 — Hello", "02 / 08 — Identity", "03 / 08 — Role"];

/** HEY, the name and the role: the first 5.6 seconds. Also the start of the film (scripts/film). */
export function opening(intro: HTMLElement) {
  const $ = gsap.utils.selector(intro);
  const scenes = $(".intro-scene"), [chapter] = $(".intro-chapter");
  const show = (index: number) => () => {
    scenes.forEach((scene, i) => { scene.style.visibility = i === index ? "inherit" : "hidden"; });
    chapter.textContent = chapters[index];
  };
  const hey = $(".intro-hey .letter");
  const play = gsap.timeline({ paused: true })
    .call(show(0), [], 0)
    .from($(".intro-hello .guide.h"), { scaleX: 0, duration: 0.6, ease: "expo.out", stagger: 0.08 }, 0)
    .from($(".intro-hello .guide.v"), { scaleY: 0, duration: 0.6, ease: "expo.out", stagger: 0.08 }, 0.05)
    .from(hey, { yPercent: 105, duration: 0.5, ease: "expo.out", stagger: 0.09 }, 0.1)
    .set(hey, { color: "var(--ink)", stagger: 0.16 }, 0.62)
    .from($(".intro-hey i"), { scale: 0, duration: 0.3, ease: "back.out(3)" }, 1.15)
    .call(show(1), [], CUTS.identity)
    .from($(".intro-identity"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, ease: "power3.out" }, CUTS.identity)
    .from($(".intro-identity .push"), { scale: 1.07, duration: 1.75, ease: "expo.out" }, CUTS.identity)
    .call(show(2), [], CUTS.role)
    .from($(".intro-role .push"), { scale: 1.3, duration: 1.2, ease: "expo.out" }, CUTS.role)
    .from($(".intro-role .guide.h"), { scaleX: 0, duration: 0.5, ease: "expo.out", stagger: 0.06 }, CUTS.role + 0.1)
    .from($(".intro-role .guide.v"), { scaleY: 0, duration: 0.5, ease: "expo.out", stagger: 0.06 }, CUTS.role + 0.1)
    .set({}, {}, CUTS.exit);
  // Both copies of a headline must move as one, or the inversion tears into colours.
  for (const copy of $(".intro-role .hero-type")) {
    play.from(copy.querySelectorAll(".letter"), { yPercent: 112, duration: 0.7, ease: "expo.out", stagger: 0.035 }, CUTS.role + 0.05);
  }
  return play;
}
