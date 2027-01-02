"use client";

import { useLayoutEffect, useRef } from "react";
import { reflection } from "./HowrahBridge";

export function InkFlow() {
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = ref.current!;
    const page = svg.parentElement!;
    const portrait = page.querySelector<HTMLElement>(".cover-art")!;
    const river = page.querySelector<SVGSVGElement>(".corr__river")!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const gradient = svg.querySelector("linearGradient")!;
    const paths = Array.from(svg.querySelectorAll("path"));

    let travel = 1;
    function fit() {
      const { width: w, top, left } = svg.getBoundingClientRect();
      const frame = portrait.getBoundingClientRect();
      const bank = river.getBoundingClientRect();
      const margin = w - frame.right + left;
      // Map the original lower sweep from the same centered viewBox as the rear print.
      const unit = Math.min(frame.width / 640, frame.height / 540);
      const originX = frame.left - left + frame.width / 2 - 320 * unit;
      const originY = frame.top - top + frame.height / 2 - 270 * unit;
      const point = (px: number, py: number) => `${originX + px * unit} ${originY + py * unit}`;
      const y = frame.bottom - top;
      // The river uses xMidYMid slice, which crops the two banks on phones.
      const scale = Math.max(w / 1400, bank.height / 260);
      const water = bank.top - top + bank.height / 2 + 64 * scale;
      const bends = 2 * Math.max(1, Math.round((water - y) / 830));
      const pitch = (water - y) / bends;

      gradient.setAttribute("y1", String(y));
      gradient.setAttribute("y2", String(water));
      paths.forEach((path, i) => {
        const t = i / (paths.length - 1);
        const x = w - margin * (.14 + .57 * t);
        const line = 15 * t;
        const reach = Math.min(64, originX / unit * .45);
        const end = 342 + line * 10;
        const start = frame.width > w * .7 ? originY + (534-line*8)*unit : y-9-21*t;
        let d = `M-2 ${start} C${originX*.6} ${start} ${point(-2-reach, 496-line*6+reach*(191-line*9)/196)} ${point(-2, 496-line*6)}
          C${point(194, 305+line*3)} ${point(403, 709-line*10)} ${point(642, end)}
          Q${x} ${originY+end*unit-(x-originX-642*unit)*(367-line*20)/239} ${x} ${y}`;
        path.setAttribute("d", d);
        const lead = path.getTotalLength();

        for (let j = 0; j < bends; j++) {
          const bend = (j % 2 ? -1 : 1) * margin * (2*t - 1) * .57;
          d += ` c0 ${pitch*.4} ${bend} ${pitch*.6} ${bend} ${pitch}`;
        }
        const [, rx, ry] = reflection[i];
        const endX = w / 2 + (rx - 700) * scale;
        const endY = water + (ry - 194) * scale;
        d += ` C${x} ${endY+18*scale} ${endX+75*scale} ${endY-12*scale} ${endX} ${endY}`;
        path.setAttribute("d", d);
        const length = path.getTotalLength();
        path.style.strokeDasharray = String(length);
        // Carry the first curve to the fold even on tall, narrow screens.
        const initial = lead + Math.max(0, window.innerHeight - y + 24);
        path.style.setProperty("--remaining", String(Math.max(0, length - initial)));
      });
      travel = Math.max(1, document.documentElement.scrollHeight - window.innerHeight - 1);
      draw();
    }

    function draw() {
      const remaining = motion.matches ? Math.max(0, Math.min(1, 1 - scrollY / travel)) : 0;
      svg.style.setProperty("--unread", String(remaining));
    }

    const resize = new ResizeObserver(fit);
    [page, portrait, river].forEach(el => resize.observe(el));
    window.addEventListener("resize", fit);
    motion.addEventListener("change", draw);
    window.addEventListener("scroll", draw, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", fit);
      motion.removeEventListener("change", draw);
      window.removeEventListener("scroll", draw);
    };
  }, []);

  return (
    <svg className="ink-flow" ref={ref} aria-hidden="true" fill="none" stroke="url(#page-ink)">
      <defs>
        <linearGradient id="page-ink" gradientUnits="userSpaceOnUse" x1="0" x2="0">
          <stop stopColor="var(--red)" />
          <stop offset=".06" stopColor="var(--red)" stopOpacity=".48" />
          <stop offset=".94" stopColor="var(--red)" stopOpacity=".48" />
          <stop offset="1" stopColor="var(--red)" />
        </linearGradient>
      </defs>
      {reflection.map(([, , y]) => <path key={y} />)}
    </svg>
  );
}
