"use client";

import { useEffect, useRef } from "react";
import { chapters, role, total } from "@/content/chapters";
import { site } from "@/content/site";
import { gsap, motionOn } from "@/lib/motion";

const two = (n: number) => String(Math.floor(n)).padStart(2, "0");
const GLYPHS = "ABCDEFGHKLMNPRSTUVXYZ0123456789/";

/** Where the page is, as a film would say it: seconds on an 18 second clock, and the chapter. */
function read() {
  const middle = innerHeight / 2;
  for (const chapter of chapters) {
    const box = document.getElementById(chapter.id)?.getBoundingClientRect();
    if (!box || box.bottom <= middle) continue;
    const t = gsap.utils.clamp(0, 1, (middle - box.top) / box.height);
    const light = document.documentElement.dataset.scene === "role" && chapter.id === "identity";
    return { time: gsap.utils.interpolate(chapter.from, chapter.to, t), ...(light ? role : { number: chapter.number, name: chapter.name }) };
  }
  return { time: total, number: "08", name: "Contact" };
}

export function Hud() {
  const clock = useRef<HTMLSpanElement>(null);
  const chapter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let scroll = -1, last = 0, label = "", scene: string | undefined, scramble: gsap.core.Tween | undefined;

    const update = () => {
      const y = window.scrollY;
      if (y === scroll && scene === root.dataset.scene) return;
      scene = root.dataset.scene;
      // Hide on the way down, return on the way up. The hero's first screen always shows it.
      if (y < innerHeight * 0.6 || y < last - 4) delete root.dataset.chrome;
      else if (y > last + 4) root.dataset.chrome = "hidden";
      if (Math.abs(y - last) > 4) last = y;
      scroll = y;

      const now = read();
      clock.current!.textContent = `00:00:${two(now.time)}:${two((now.time % 1) * 60)}`;
      bar.current!.style.transform = `scaleX(${now.time / total})`;

      const next = `${now.number} / 08 — ${now.name}`;
      if (next === label) return;
      const first = !label;
      label = next;
      scramble?.kill();
      if (first || !motionOn()) { chapter.current!.textContent = next; return; }
      const state = { n: 0 };
      scramble = gsap.to(state, {
        n: next.length, duration: 0.42, ease: "none",
        onUpdate: () => {
          const done = Math.floor(state.n);
          chapter.current!.textContent = next.slice(0, done) + next.slice(done).replace(/\w/g, () => gsap.utils.random(GLYPHS.split("")));
        },
      });
    };
    const resize = () => { scroll = -1; };
    gsap.ticker.add(update);
    addEventListener("resize", resize);
    return () => {
      gsap.ticker.remove(update);
      removeEventListener("resize", resize);
      scramble?.kill();
      delete root.dataset.chrome;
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
