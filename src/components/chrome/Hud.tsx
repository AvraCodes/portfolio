"use client";

import { useEffect, useRef } from "react";
import { chapters, role, total } from "@/content/chapters";
import { number } from "@/content/projects";
import { site } from "@/content/site";
import { gsap, motionOn, skims } from "@/lib/motion";
import { timecode } from "@/lib/timecode";

const GLYPHS = "ABCDEFGHKLMNPRSTUVXYZ0123456789/";

/** Where the page is, as a film would say it: seconds on an 18 second clock, and the chapter. */
function read() {
  const middle = innerHeight / 2;
  const found = chapters.flatMap((chapter) => {
    const box = document.getElementById(chapter.id)?.getBoundingClientRect();
    return box ? [{ ...chapter, top: box.top, bottom: box.bottom }] : [];
  });
  // Sections overlap, so a chapter lasts until the next one reaches the middle.
  const i = Math.max(0, found.findLastIndex(({ top }) => top <= middle)), now = found[i];
  if (!now) return null;
  const t = gsap.utils.clamp(0, 1, (middle - now.top) / ((found[i + 1]?.top ?? now.bottom) - now.top));
  // A bar with a dark scrolling section under it gets a fade, so its text never prints over that section's own.
  const under = (y: number) => found.findLast(({ top }) => top <= y)?.id;
  const veil = [["top", 70], ["foot", innerHeight - 60]].filter(([, y]) => !["identity", "method", undefined].includes(under(y as number))).map(([bar]) => bar).join(" ");
  // Inside the work the label names the project. Its anchors stay in the flow while the cards are pinned.
  const anchors = now.id === "work" ? [...document.querySelectorAll<HTMLElement>(".work-target")] : [];
  const at = anchors.findLastIndex((anchor) => anchor.getBoundingClientRect().top <= middle);
  const project = at >= 0 && `Work ${number(at + 1)} / ${number(anchors.length)} — ${anchors[at].dataset.title}`;
  const light = document.documentElement.dataset.scene === "role" && now.id === "identity";
  return { veil, project, time: gsap.utils.interpolate(now.from, now.to, t), ...(light ? role : { number: now.number, name: now.name }) };
}

export function Hud() {
  const clock = useRef<HTMLSpanElement>(null);
  const chapter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let scroll = -1, last = 0, label = "", scene: string | undefined, scramble: gsap.core.Tween | undefined, settle: ReturnType<typeof setTimeout> | undefined;

    const update = (_: number, ms: number) => {
      const y = window.scrollY;
      if (y === scroll && scene === root.dataset.scene) return;
      scene = root.dataset.scene;
      const now = read(), skimming = scroll >= 0 && skims(y - scroll, ms);
      scroll = now ? y : -1; // No chapters on this page: look again, so the clock is right after going home.
      if (!now) { delete root.dataset.chrome; delete root.dataset.chapter; delete root.dataset.veil; delete root.dataset.tracking; label = ""; return; }
      // Hide on the way down, return on the way up. The hero's first screen always shows it.
      if (y < innerHeight * 0.6 || y < last - 4) delete root.dataset.chrome;
      else if (y > last + 4 && !document.activeElement?.matches(".nav :focus-visible")) root.dataset.chrome = "hidden";
      if (Math.abs(y - last) > 4) last = y;
      if (skimming) {
        root.dataset.skimming = "";
        clearTimeout(settle);
        settle = setTimeout(() => { delete root.dataset.skimming; }, 650);
      }
      root.toggleAttribute("data-tracking", !!now.project);
      if (root.dataset.veil !== now.veil) root.dataset.veil = now.veil;
      clock.current!.firstChild!.nodeValue = timecode(now.time); // every frame, so without replacing the node
      bar.current!.style.transform = `scaleX(${now.time / total})`;

      const next = now.project || `${now.number} / 08 — ${now.name}`;
      if (next === label) return;
      root.dataset.chapter = now.number; // the sound changes its chord with it
      const first = !label;
      label = next;
      scramble?.kill();
      if (first || now.project || "skimming" in root.dataset || !motionOn()) { chapter.current!.textContent = next; return; }
      const state = { n: 0 };
      scramble = gsap.to(state, {
        n: next.length, duration: 0.42, ease: "none",
        onUpdate: () => {
          const done = Math.floor(state.n);
          chapter.current!.firstChild!.nodeValue = next.slice(0, done) + next.slice(done).replace(/\w/g, () => gsap.utils.random(GLYPHS.split("")));
        },
      });
    };
    const resize = () => { scroll = -1; };
    // Tabbing into the hidden nav brings both bars back, with the fade behind them.
    const focus = (event: FocusEvent) => { if ((event.target as Element).matches(".nav :focus-visible")) delete root.dataset.chrome; };
    gsap.ticker.add(update);
    addEventListener("resize", resize);
    addEventListener("focusin", focus);
    return () => {
      gsap.ticker.remove(update);
      removeEventListener("resize", resize);
      removeEventListener("focusin", focus);
      scramble?.kill();
      clearTimeout(settle);
      delete root.dataset.skimming;
      delete root.dataset.tracking;
      delete root.dataset.chrome;
      delete root.dataset.chapter;
      delete root.dataset.veil;
    };
  }, []);

  return (
    <div className="hud label" aria-hidden="true">
      <div className="hud-frame" />
      <i /><i /><i /><i />
      <div className="hud-foot">
        <span ref={clock}>00:00:01:48</span>
        <span ref={chapter} className="hud-chapter">02 / 08 — Identity</span>
        <span className="hud-place">{site.coordinates}</span>
        <span className="hud-bar"><span ref={bar} /></span>
      </div>
    </div>
  );
}
