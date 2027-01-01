"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, useMotion } from "@/lib/motion";

/**
 * The name in small squares that fly together while it scrolls in and move away from the mouse.
 * The real text stays underneath: touch screens, reduced motion and failed scripts simply show that.
 */
export function ClosingName() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useMotion();
  const [height, setHeight] = useState("");

  useEffect(() => {
    const word = root.current!.querySelector<HTMLElement>("p")!;
    const measure = new ResizeObserver(() => setHeight(String(Math.round(parseFloat(getComputedStyle(word).fontSize) * 0.73))));
    measure.observe(word);
    return () => measure.disconnect();
  }, []);

  useEffect(() => {
    if (!motion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = root.current!, word = el.querySelector<HTMLElement>("p")!, canvas = el.querySelector("canvas")!, context = canvas.getContext("2d")!;
    const ratio = Math.min(2, devicePixelRatio);
    const mouse = { x: -9999, y: -9999 };
    let home = new Float32Array(), from = new Float32Array(), off = new Float32Array(), speed = new Float32Array();
    let count = 0, step = 3, reach = 90, W = 0, H = 0, travel = 0, near = false, last = -1, still = 0, gone = false;

    const build = async () => {
      await document.fonts.ready;
      if (gone) return;
      const style = getComputedStyle(word), size = parseFloat(style.fontSize), box = word.getBoundingClientRect(), frame = el.getBoundingClientRect();
      W = frame.width;
      H = frame.height + size;
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      canvas.style.height = `${H}px`;
      canvas.style.top = `${-size / 2}px`;
      // On tall screens the page ends before the name has climbed far, so it must finish within what is left.
      travel = (document.documentElement.scrollHeight - scrollY - frame.top) * 0.85;
      step = Math.max(2.4, size / 70);
      reach = Math.max(90, size * 0.6);
      const sample = document.createElement("canvas");
      sample.width = Math.ceil(W);
      sample.height = Math.ceil(H);
      const pen = sample.getContext("2d", { willReadFrequently: true })!;
      pen.font = `900 ${size}px ${style.fontFamily}`;
      pen.letterSpacing = style.letterSpacing;
      pen.textBaseline = "alphabetic";
      const metrics = pen.measureText(site.name.toUpperCase());
      const baseline = box.top - frame.top + size / 2 + (box.height + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
      pen.fillText(site.name.toUpperCase(), box.left - frame.left, baseline);
      const alpha = pen.getImageData(0, 0, sample.width, sample.height).data, points: number[] = [];
      for (let y = 0; y < H - 1; y += step) for (let x = 0; x < W - 1; x += step) {
        if (alpha[(Math.round(y) * sample.width + Math.round(x)) * 4 + 3] > 128) points.push(x, y);
      }
      count = points.length / 2;
      home = new Float32Array(points);
      from = new Float32Array(points.length).map((_, i) => points[i] + gsap.utils.random(-1, 1) * (i % 2 ? size * 0.75 : size * 0.9));
      off = new Float32Array(points.length);
      speed = new Float32Array(points.length);
      last = -1;
      el.dataset.dots = "";
    };
    const tick = () => {
      if (!near || !count) return;
      const box = el.getBoundingClientRect(), p = gsap.utils.clamp(0, 1, (innerHeight * 0.98 - box.top) / Math.min(innerHeight * 0.4, travel));
      const eased = 1 - Math.pow(1 - p, 3), mx = mouse.x - box.left, my = mouse.y - box.top + (H - box.height) / 2;
      const close = mx > -reach && mx < W + reach && my > -reach && my < H + reach;
      still = close || p !== last ? 0 : still + 1;
      last = p;
      if (still > 90) return; // everything has settled
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, W, H);
      context.fillStyle = "#edecf1";
      const dot = step * 0.72;
      for (let i = 0; i < count * 2; i += 2) {
        const x = from[i] + (home[i] - from[i]) * eased, y = from[i + 1] + (home[i + 1] - from[i + 1]) * eased;
        if (close) {
          const dx = x + off[i] - mx, dy = y + off[i + 1] - my, d = Math.hypot(dx, dy) || 1;
          if (d < reach) { const force = (1 - d / reach) * 2.4; speed[i] += (dx / d) * force; speed[i + 1] += (dy / d) * force; }
        }
        speed[i] = (speed[i] - off[i] * 0.045) * 0.9;
        speed[i + 1] = (speed[i + 1] - off[i + 1] * 0.045) * 0.9;
        off[i] += speed[i];
        off[i + 1] += speed[i + 1];
        context.fillRect(x + off[i], y + off[i + 1], dot, dot);
      }
    };
    const seen = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; }, { rootMargin: "20%" });
    const resized = new ResizeObserver(() => { build(); });
    const move = (event: PointerEvent) => { mouse.x = event.clientX; mouse.y = event.clientY; };
    seen.observe(el);
    resized.observe(el); // also runs once straight away
    addEventListener("pointermove", move, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      gone = true;
      seen.disconnect();
      resized.disconnect();
      removeEventListener("pointermove", move);
      gsap.ticker.remove(tick);
      delete el.dataset.dots;
    };
  }, [motion]);

  return (
    <div className="closing" ref={root}>
      <span className="closing-ruler" aria-hidden="true"><span className="size">{height}</span></span>
      <p>{site.name}</p>
      <i className="square" />
      <canvas aria-hidden="true" />
    </div>
  );
}
