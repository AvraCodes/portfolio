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

    let initial = 0;
    let turnAt = 0;
    let finish = 1;
    function fit() {
      const { width: w, top, left } = svg.getBoundingClientRect();
      const frame = portrait.getBoundingClientRect();
      const bank = river.getBoundingClientRect();
      const margin = w - frame.right + left;
      const y = frame.bottom - top;
      // The river uses xMidYMid slice, which crops the two banks on phones.
      const scale = Math.max(w / 1400, bank.height / 260);
      const water = bank.top - top + bank.height / 2 + 64 * scale;
      const corner = water - 20 * scale;
      const run = corner - y;
      const bends = 2 * Math.max(1, Math.round(run / 830));
      const pitch = run / bends;
      const viewport = window.innerHeight;
      const travel = document.documentElement.scrollHeight - viewport;
      // Keep the advancing tip in view, with a separate scroll range for the horizontal turn.
      finish = Math.max(1, travel - Math.min(45, viewport * .05));
      initial = Math.max(0, viewport * .56 - y) / run;
      turnAt = Math.max(1, Math.min(finish - 1, corner - viewport * .86));

      gradient.setAttribute("y1", String(y));
      gradient.setAttribute("y2", String(water));
      paths.forEach((path, i) => {
        const t = i / (paths.length - 1);
        // Start behind the jacket, below the lettering and both rear prints.
        const centre = frame.left - left + frame.width / 2;
        const x = w - margin * (.67 - .42*t);
        const crest = y - frame.height * (.07 + .14*t);
        let d = `M${centre} ${y-frame.height*.06}
          C${centre+frame.width*.26} ${y-frame.height*.06} ${x} ${crest} ${x} ${y}`;
        path.setAttribute("d", d);
        const lead = path.getTotalLength();

        // Widen the bundle without swapping the order of the strands.
        let prev = x;
        for (let j = 1; j <= bends; j++) {
          const f = j / bends;
          const sway = j === bends ? 0 : (j % 2 ? -.09 : .09);
          const next = x + margin * (sway + (t-.5)*.32*f);
          d += ` c0 ${pitch*.4} ${next-prev} ${pitch*.6} ${next-prev} ${pitch}`;
          prev = next;
        }
        path.setAttribute("d", d);
        const body = path.getTotalLength();
        const [rx, , ry] = reflection[i];
        const endX = w / 2 + (rx - 700) * scale;
        const endY = water + (ry - 194) * scale;
        // Continue each strand through its ripple to the left tip in the water.
        const radius = endY - corner;
        d += ` Q${prev} ${endY} ${prev-radius} ${endY} H${endX}`;
        path.setAttribute("d", d);
        const length = path.getTotalLength();
        path.style.strokeDasharray = String(length);
        path.style.setProperty("--run", String(body - lead));
        path.style.setProperty("--turn", String(length - body));
      });
      svg.dataset.ready = "";
      draw();
    }

    function draw() {
      const scroll = motion.matches ? Math.max(0, window.scrollY) : finish;
      const clamp = (n: number) => Math.max(0, Math.min(1, n));
      svg.style.setProperty("--unread", String((1 - initial) * clamp(1 - scroll / turnAt)));
      svg.style.setProperty("--unturned", String(clamp((finish - scroll) / (finish - turnAt))));
    }

    const resize = new ResizeObserver(fit);
    [page, portrait, river].forEach(el => resize.observe(el));
    window.addEventListener("resize", fit);
    motion.addEventListener("change", draw);
    window.addEventListener("scroll", draw, { passive: true });
    return () => {
      delete svg.dataset.ready;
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
