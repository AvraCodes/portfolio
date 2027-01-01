"use client";

import { useEffect, useRef } from "react";
import { contact } from "@/content/contact";
import { gsap, useMotion } from "@/lib/motion";

const COPIES = 4;
const ribbon = contact.ribbon.map((phrase) => `${phrase} ✦ `).join("").toUpperCase();

/** One straight row that speeds up and leans with the scroll, and one on a curve that can be dragged. */
export function Marquees() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useMotion();

  useEffect(() => {
    if (!motion) return;
    const el = root.current!, row = el.querySelector<HTMLElement>(".marquee-row")!, svg = el.querySelector("svg")!;
    const path = svg.querySelector("textPath")!, text = svg.querySelector("text")!;
    let period = 0, loop = 0, near = false, scrolled = scrollY, speed = 0, x = 0, offset = 0, drag: number | null = null, push = 0;
    const measure = () => { period = row.scrollWidth / COPIES; loop = text.getComputedTextLength() / COPIES; };
    const tick = (_: number, ms: number) => {
      const moved = scrollY - scrolled;
      scrolled = scrollY;
      if (!near) return;
      const dt = Math.min(ms, 50) / 1000;
      speed += (gsap.utils.clamp(-1, 1, moved / 60) - speed) * (1 - Math.exp(-6 * dt));
      x = gsap.utils.wrap(-period, 0, x - innerWidth * (0.06 + Math.abs(speed) * 0.84) * dt);
      row.style.transform = `translateX(${x}px) skewX(${-speed * 9}deg)`;
      push *= Math.exp(-3 * dt);
      offset = gsap.utils.wrap(-loop, 0, offset + (drag === null ? 46 + push + speed * 300 : 0) * dt);
      path.setAttribute("startOffset", String(offset));
    };
    const seen = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; });
    const resized = new ResizeObserver(measure);
    const listeners = new AbortController(), { signal } = listeners;
    // The drawing is scaled to the screen, so pointer pixels become drawing units.
    const unit = () => svg.viewBox.baseVal.width / svg.getBoundingClientRect().width;
    svg.addEventListener("pointerdown", (event) => { drag = event.clientX; push = 0; svg.setPointerCapture(event.pointerId); }, { signal });
    svg.addEventListener("pointermove", (event) => {
      if (drag === null) return;
      const by = (event.clientX - drag) * unit();
      drag = event.clientX;
      offset = gsap.utils.wrap(-loop, 0, offset + by);
      push = gsap.utils.clamp(-2400, 2400, by * 60);
      path.setAttribute("startOffset", String(offset));
    }, { signal });
    for (const end of ["pointerup", "pointercancel"] as const) svg.addEventListener(end, () => { drag = null; }, { signal });

    document.fonts.ready.then(measure);
    seen.observe(el);
    resized.observe(el);
    gsap.ticker.add(tick);
    return () => {
      seen.disconnect();
      resized.disconnect();
      listeners.abort();
      gsap.ticker.remove(tick);
      row.style.transform = "";
      path.setAttribute("startOffset", "0");
    };
  }, [motion]);

  return (
    <div className="marquees" ref={root} aria-hidden="true">
      <div className="marquee-row">
        {Array.from({ length: COPIES }, (_, copy) => contact.marquee.map((word) => <span key={word + copy}>{word}<i className="square" /></span>))}
      </div>
      <svg viewBox="0 0 1440 190" data-tip="Drag">
        <path id="ribbon" d="M-60 62C300 210 420 150 720 128S1180 40 1500 120" fill="none" />
        <text><textPath href="#ribbon" startOffset="0">{ribbon.repeat(COPIES)}</textPath></text>
      </svg>
    </div>
  );
}
