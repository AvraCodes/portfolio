"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, useMotion } from "@/lib/motion";

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const DOT = 3; // CSS pixels per dither dot

/** The sky is its own layer, so the clouds can move behind a still figure. A dithered spot follows the pointer. */
export function Portrait() {
  const frame = useRef<HTMLDivElement>(null);
  const motion = useMotion();
  const [size, setSize] = useState("");

  useEffect(() => {
    const el = frame.current!;
    const measure = new ResizeObserver(() => setSize(`${el.offsetWidth} × ${el.offsetHeight}`));
    measure.observe(el);
    // Touch screens have no hover, so there the clouds move while the picture is in view.
    const seen = new IntersectionObserver(([entry]) => el.toggleAttribute("data-live", entry.isIntersecting), { threshold: 0.8 });
    if (matchMedia("(hover: none)").matches) seen.observe(el);
    return () => { measure.disconnect(); seen.disconnect(); };
  }, []);

  useEffect(() => {
    if (!motion || !matchMedia("(hover: hover)").matches) return;
    const el = frame.current!, canvas = el.querySelector("canvas")!, context = canvas.getContext("2d", { willReadFrequently: true })!;
    const spot = { x: 0, y: 0, tx: 0, ty: 0, size: 0, target: 0 };
    let light: Uint8ClampedArray | undefined, W = 0, H = 0, sampled = 0, running = false;

    const load = () => {
      const images = [...el.querySelectorAll("img")];
      if (!images.every((image) => image.complete && image.naturalWidth)) return;
      W = canvas.width = Math.round(el.offsetWidth / DOT);
      H = canvas.height = Math.round(el.offsetHeight / DOT);
      const inner = el.getBoundingClientRect();
      images.forEach((image) => {
        const box = image.getBoundingClientRect(); // the sky is wider than the frame and may have drifted
        context.drawImage(image, (box.left - inner.left) / DOT, 0, box.width / DOT, H);
      });
      light = context.getImageData(0, 0, W, H).data;
      context.clearRect(0, 0, W, H);
    };
    const tick = (time: number, ms: number) => {
      if (time - sampled > 0.5) { load(); sampled = time; } // the clouds move and the window may have been resized
      const ease = (rate: number) => 1 - Math.exp((-rate * Math.min(ms, 50)) / 1000);
      spot.x += (spot.tx - spot.x) * ease(9);
      spot.y += (spot.ty - spot.y) * ease(9);
      spot.size += (spot.target - spot.size) * ease(6);
      const out = context.createImageData(W, H), pixels = new Uint32Array(out.data.buffer), radius = Math.max(1, spot.size * W * 0.42);
      if (spot.size > 0.02) {
        for (let y = Math.max(0, Math.floor(spot.y - radius)); y < Math.min(H, spot.y + radius); y++) {
          for (let x = Math.max(0, Math.floor(spot.x - radius)); x < Math.min(W, spot.x + radius); x++) {
            const level = BAYER[(y % 4) * 4 + (x % 4)], i = y * W + x;
            if ((1 - Math.hypot(x - spot.x, y - spot.y) / radius) * 2.2 < level) continue;
            pixels[i] = light![i * 4] / 255 > level ? 0xfff1eced : 0xff11090b; // canvas or ink, as ABGR
          }
        }
      }
      context.putImageData(out, 0, 0);
      if (spot.target || spot.size > 0.02) return;
      gsap.ticker.remove(tick);
      running = false;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!light) load();
      if (!light) return;
      const box = el.getBoundingClientRect();
      spot.tx = ((event.clientX - box.left) / box.width) * W;
      spot.ty = ((event.clientY - box.top) / box.height) * H;
      spot.target = 1;
      if (running) return;
      running = true;
      spot.x = spot.tx;
      spot.y = spot.ty;
      gsap.ticker.add(tick);
    };
    const leave = () => { spot.target = 0; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.ticker.remove(tick);
      context.clearRect(0, 0, W, H);
    };
  }, [motion]);

  return (
    <figure className="portrait">
      <figcaption><span className="tag">{site.name} / Portrait</span><span>Kolkata, IN</span></figcaption>
      <div className="selection handles" ref={frame} data-tip="@AvraCodes">
        <div className="portrait-clip" data-reveal="clip">
          <Image className="portrait-sky" src="/about/sky.webp" alt="" fill sizes="(max-width: 760px) 100vw, 40vw" />
          <Image src="/about/me.webp" alt="Avra Paul in sunglasses and a padded vest, looking down at the camera under a cloudy sky" fill sizes="(max-width: 760px) 100vw, 34vw" />
          <canvas aria-hidden="true" />
        </div>
        <i /><i /><i /><i />
      </div>
      <span className="size" aria-hidden="true">{size}</span>
    </figure>
  );
}
