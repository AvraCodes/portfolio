"use client";

import { useLayoutEffect, useRef } from "react";

const strandCount = 15;

export function InkFlow() {
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = ref.current!;
    const page = svg.parentElement!;
    const portrait = page.querySelector<HTMLElement>(".cover-art")!;
    const river = page.querySelector<SVGSVGElement>(".corr__river")!;
    const sections = ["#brief", "#letter"].map(id => page.querySelector<HTMLElement>(id)!);
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const gradient = svg.querySelector("linearGradient")!;
    const strands = Array.from(svg.querySelectorAll("path"));
    let paths = strands;
    let geometry = "";
    let stops: number[] = [];
    let lengths: number[][] = [];

    function fit() {
      const { width: w, top, left } = svg.getBoundingClientRect();
      const frame = portrait.getBoundingClientRect();
      const bank = river.getBoundingClientRect();
      const margin = w - frame.right + left;
      const start = frame.bottom - top - frame.height * .14;
      const gaps = sections.map(section => {
        const height = parseFloat(getComputedStyle(section).marginTop);
        return { y: section.getBoundingClientRect().top - top - height/2, height };
      });
      const shore = bank.top - top - 24;
      const water = bank.top - top + bank.height * .75;
      gradient.setAttribute("y1", String(start));
      gradient.setAttribute("y2", String(water - bank.height * .13));
      gradient.querySelector("stop[data-bank]")!.setAttribute("offset", String((shore-start)/(water-start-bank.height*.13)));

      // Allocate scroll distance to each crossing, independent of its physical width.
      const phone = w < 768;
      const view = window.innerHeight;
      const bottom = document.documentElement.scrollHeight - view;
      const turn = Math.min(bottom - 150, shore - view * .86);
      const enter = phone ? .88 : .94;
      const exit = phone ? .36 : .46;
      stops = [0, ...gaps.flatMap(({y}) => [y - view*enter, y - view*exit]), turn, bottom - 48];

      // Mobile toolbar changes affect the scroll range but rarely change the artwork.
      const key = [w, margin, start, shore, water, ...gaps.flatMap(g => [g.y, g.height])].map(Math.round).join(",");
      if (geometry === key) {
        draw();
        return;
      }
      geometry = key;
      paths = phone ? strands.filter((_, i) => i % 2 === 0) : strands;
      lengths = paths.map((path, i) => {
        const t = i / (paths.length - 1);
        const offsets = [0];
        let side = w;
        let d = `M${side} ${start}`;
        function mark() {
          path.setAttribute("d", d);
          offsets.push(path.getTotalLength());
        }
        // Gather and release the folds inside the margin, clear of the text.
        let y = start;
        let right = true;
        const edge = (inset: number) => right ? w - inset : inset;
        function descend(to: number) {
          const n = 2 * Math.max(1, Math.round((to-y)/760));
          const step = (to-y)/n;
          for (let k = 0; k < n; k++) {
            const b = edge(margin * (.06 + .78*(k%2 ? 1-t : t)));
            d += ` C${side} ${y+step*.42} ${b} ${y+step*.58} ${b} ${y+step}`;
            side = b;
            y += step;
          }
          mark();
        }
        for (const gap of gaps) {
          const h = gap.height;
          const mid = gap.y;
          descend(mid - h*.62);
          const x = (f: number) => edge(w*f);
          const rise = h*(t-.5);
          const exit = edge(w-margin*(.12+.64*t));
          d += ` C${side} ${mid-h*.16+rise*.42} ${x(.09)} ${mid+rise*.6} ${x(.19)} ${mid+rise*.23}
            S${x(.45)} ${mid-rise*1.32-h*.27} ${x(.61)} ${mid+rise*.42}
            S${exit} ${mid-h*.22+rise*.5} ${exit} ${mid+h*.62}`;
          side = exit;
          mark();
          y = mid+h*.62;
          right = !right;
        }
        descend(shore);
        const depth = water - shore;
        const landing = w * (.76 + .2*t);
        d += ` C${side} ${shore+depth*(.48+.22*t)} ${landing+depth*.27} ${water-depth*.36} ${landing} ${water}`;
        mark();
        path.style.strokeDasharray = String(offsets.at(-1));
        return offsets;
      });
      draw();
    }

    function draw() {
      const last = stops.length - 1;
      if (last < 1) return;
      const scroll = motion.matches ? Math.max(0, window.scrollY) : stops[last];
      let k = 1;
      while (k < last && scroll > stops[k]) k++;
      const progress = Math.min(1, (scroll-stops[k-1]) / Math.max(1, stops[k]-stops[k-1]));
      // Ease into the two broad horizontal sweeps without delaying a fast flick.
      const fraction = paths.length < strandCount && (k === 2 || k === 4)
        ? progress * progress * (3 - 2 * progress)
        : progress;
      // Use the same measured shore after a resize or a project layout change.
      const ripples = k === last ? Math.max(0, (fraction - .4) / .6) : 0;
      river.style.setProperty("--ripples", String(ripples));
      paths.forEach((path, i) => {
        const row = lengths[i];
        const stagger = Math.min(36, (row[k]-row[k-1])*.18) * Math.sin(Math.PI * fraction) * i/(paths.length - 1);
        const drawn = row[k-1] + fraction * (row[k]-row[k-1]) - stagger;
        path.style.strokeDashoffset = String(row[last]-drawn);
      });
    }

    const resize = new ResizeObserver(fit);
    [page, portrait, river, ...sections].forEach(el => resize.observe(el));
    window.addEventListener("resize", fit);
    motion.addEventListener("change", draw);
    window.addEventListener("scroll", draw, { passive: true });
    return () => {
      river.style.removeProperty("--ripples");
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
          <stop offset=".06" stopColor="var(--red)" stopOpacity=".68" />
          <stop offset=".9" stopColor="var(--red)" stopOpacity=".68" />
          <stop data-bank="" offset=".97" stopColor="var(--red)" stopOpacity=".74" />
          <stop offset="1" stopColor="var(--red)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: strandCount }, (_, i) => <path key={i} />)}
    </svg>
  );
}
