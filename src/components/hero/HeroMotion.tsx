"use client";

import { useEffect, useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";

const { clamp, interpolate: mix } = gsap.utils;
const part = (p: number, from: number, to: number) => clamp(0, 1, (p - from) / (to - from));
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Scroll rests on three poses. Pairs of [share of the scroll run, progress p]. */
const RESTS = [[0, 0], [0.176, 0.3], [0.296, 0.3], [0.495, 0.6], [0.615, 0.6], [0.86, 0.97], [0.98, 0.97], [1, 1]];
function toProgress(run: number) {
  const i = Math.max(1, RESTS.findIndex(([at]) => at >= run));
  const [[a, p], [b, q]] = [RESTS[i - 1], RESTS[i]];
  return mix(p, q, part(run, a, b));
}

/** x and y are shares of the screen, w is relative to the resting head. The first pose repeats hero.css. */
const POSES = {
  desktop: [{ w: 1, x: 0.501, y: 0.1 }, { w: 0.45, x: 0.74, y: 0.494 }, { w: 1.2, x: 0.537, y: 0.067 }],
  mobile: [{ w: 1, x: 0.623, y: 0.19 }, { w: 0.55, x: 0.654, y: 0.58 }, { w: 1.07, x: 0.623, y: 0.28 }],
};
const RASTER = 1.2; // the figure is laid out at its largest size, so scaling never blurs it

export function HeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useEffect(() => {
    const section = marker.current!.parentElement!;
    const one = <T extends Element = HTMLElement>(s: string) => section.querySelector<T>(s)!;
    const all = <T extends Element = HTMLElement>(s: string) => [...section.querySelectorAll<T>(s)];
    const stage = one(".hero-stage"), ui = one(".hero-ui"), rest = one(".hero-rest"), role = one(".hero-role");
    const figures = all<SVGElement>(".hero-figure"), light = one(".hero-light"), rim = one<SVGCircleElement>(".hero-rim circle");
    const grid = one(".hero-grid"), floor = one(".hero-floor"), ring = one(".hero-ring"), cards = all(".tool");
    const dot = one(".hero-dot"), offers = all(".hero-offers li"), sentence = all("[data-line=line]"), tags = all(".hero-role li");
    const root = document.documentElement;

    let W = 0, H = 0, reach = 0, top = 0, end = 0, run = 1, head = 0, mobile = false, poses = POSES.desktop;
    const measure = () => {
      mobile = matchMedia("(max-width: 760px) and (orientation: portrait)").matches;
      poses = mobile ? POSES.mobile : POSES.desktop;
      W = stage.clientWidth;
      H = ui.clientHeight;
      reach = Math.hypot(W, stage.clientHeight);
      top = section.offsetTop;
      end = top + section.offsetHeight;
      run = section.offsetHeight - stage.offsetHeight;
      head = figures[0].getBoundingClientRect().width / 3 / (new DOMMatrix(getComputedStyle(figures[0]).transform).a || 1) / RASTER;
      const word = one(".hero-type.difference .hero-data .word:last-child"), line = word.parentElement!;
      const size = parseFloat(getComputedStyle(line).fontSize);
      dot.style.cssText = `left:${line.offsetLeft + word.offsetLeft + word.offsetWidth + size * 0.02}px;top:${line.offsetTop + word.offsetTop + size * 0.69}px;width:${size * 0.14}px;height:${size * 0.14}px`;
      // On narrow, tall screens the head comes down to meet the headline. hero.css does the same for the first pose.
      const meet = (w: number, y: number) => (mobile ? y : Math.max(y, 0.541 - (0.92 * w * head) / H));
      poses = poses.map((pose, i) => (i === 1 ? pose : { ...pose, y: meet(pose.w, pose.y) }));
      drawn = -1;
    };

    // Letters rise into place from behind their baseline, left to right, and leave together.
    const lines = Object.fromEntries(["im", "name", "data", "ai"].map((id) => [id, all(`[data-line=${id}]`).map((line) => ({ line, letters: [...line.querySelectorAll<HTMLElement>(".letter")] }))]));
    const rise = (id: string, enter: number, leave: number) => {
      for (const { line, letters } of lines[id]) {
        line.style.visibility = enter > 0 && leave < 1 ? "visible" : "hidden";
        letters.forEach((letter, i) => {
          const t = clamp(0, 1, (enter - (i / letters.length) * 0.35) / 0.65);
          letter.style.transform = `translateY(${leave > 0 ? -112 * leave ** 3 : t < 1 ? 112 * 2 ** (-10 * t) : 0}%)`;
        });
      }
    };

    const spin = { angle: 0.5, extra: 0, speed: 0.42, kick: 0, tiltX: 0, tiltY: 0 };
    const pointer = { x: 0, y: 0, over: false };
    let drawn = -1, scrolled = scrollY, offer = 0;

    const draw = (p: number) => {
      const a = inOut(part(p, 0.04, 0.32)), b = inOut(part(p, 0.35, 0.55));
      const at = (key: "w" | "x" | "y") => mix(mix(poses[0][key], poses[1][key], a), poses[2][key], b);
      const w = at("w") * head, x = at("x") * W, y = at("y") * H;

      if (p !== drawn) {
        const pose = `translate(${x - 1.5 * w}px, ${y}px) scale(${w / head / RASTER})`;
        figures.forEach((figure) => { figure.style.transform = pose; });
        grid.style.opacity = String(1 - a);
        floor.style.opacity = String(a * (1 - b));

        const wipe = part(p, 0.35, 0.53), r = wipe ** 1.7 * reach;
        const cx = W * (mobile ? 0.54 : 0.36), cy = H * (mobile ? 0.64 : 0.35);
        light.style.visibility = wipe ? "visible" : "hidden";
        light.style.clipPath = wipe < 1 ? `circle(${r}px at ${cx}px ${cy}px)` : "none";
        gsap.set(rim, { attr: { r: wipe < 1 ? r : 0, cx, cy } });

        rise("im", 1, part(p, 0.03, 0.12));
        rise("name", 1, part(p, 0.04, 0.15));
        rise("data", part(p, 0.155, 0.28), part(p, 0.37, 0.45));
        rise("ai", part(p, 0.47, 0.59), 0);
        sentence.forEach((line) => { line.style.opacity = String(1 - part(p, 0.01, 0.07)); });
        dot.style.transform = `scale(${part(p, 0.25, 0.28) * (1 - part(p, 0.36, 0.39))})`;

        const ui = 1 - part(p, 0, 0.167);
        rest.style.opacity = String(ui);
        rest.style.visibility = ui ? "visible" : "hidden"; // also takes the buttons out of the tab order
        role.style.opacity = String(part(p, 0.57, 0.63));
        tags.forEach((tag, i) => {
          tag.style.opacity = String(part(p, 0.6 + i * 0.05, 0.62 + i * 0.05));
          tag.toggleAttribute("data-on", p > 0.64 + i * 0.05);
        });
        if (p > 0.47) root.dataset.scene = "role"; else delete root.dataset.scene;
      }

      const fade = 1 - part(p, 0.33, 0.41);
      if (fade || drawn < 0) {
        ring.style.visibility = fade ? "visible" : "hidden";
        const radius = w * (mobile ? 0.85 : 0.98), lift = mix(0, w * 0.55, inOut(part(p, 0.14, 0.32)));
        const middle = y + w * (mobile ? 0.02 : 0.24) + lift;
        const size = mobile ? 0.8 : 0.68; // perspective enlarges the front cards again
        const tx = 0.24 + spin.tiltX, tz = 0.2 + spin.tiltY;
        cards.forEach((card, i) => {
          const angle = spin.angle + spin.extra + (i / cards.length) * Math.PI * 2;
          const cx = Math.cos(angle) * radius, cz = Math.sin(angle) * radius;
          const dy = cz * Math.sin(tx);
          const px = x + cx * Math.cos(tz) + dy * Math.sin(tz), py = middle + dy * Math.cos(tz) - cx * Math.sin(tz);
          card.style.transform = `translate3d(${px}px, ${py}px, ${cz * Math.cos(tx)}px) rotateY(${Math.cos(angle) * 35}deg) scale(${(w / head) * size})`;
          card.style.opacity = String(fade); // never on the ring itself: that would flatten the 3D scene
        });
      } else ring.style.visibility = "hidden";
      drawn = p;
    };

    const tick = (_: number, ms: number) => {
      const moved = scrollY - scrolled, dt = Math.min(ms, 50) / 1000;
      scrolled = scrollY;
      if (scrollY > end) return; // scrolled out of view
      let p = toProgress(clamp(0, 1, (scrollY - top) / run));
      if (!motion) {
        p = p < 0.1 ? 0 : p < 0.45 ? 0.3 : 1; // three still pictures
        if (p !== drawn) draw(p);
        return;
      }
      const ease = (rate: number) => 1 - Math.exp(-rate * dt);
      spin.kick = clamp(-3, 3, spin.kick * (1 - ease(2.4)) + moved * 0.004);
      spin.speed += ((pointer.over ? 0.025 : 0.42) - spin.speed) * ease(2.5);
      spin.angle += (spin.speed + spin.kick) * dt;
      spin.tiltX += (pointer.y * 0.035 - spin.tiltX) * ease(3);
      spin.tiltY += (pointer.x * 0.055 - spin.tiltY) * ease(3);
      if (p < 0.41 || p !== drawn) draw(p);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = (event.clientX / W) * 2 - 1;
      pointer.y = (event.clientY / H) * 2 - 1;
      pointer.over = !!(event.target as Element).closest?.(".tool");
    };
    const click = () => { if (motion) gsap.to(spin, { extra: "+=6.283185", duration: 0.8, ease: "power3.out", overwrite: true }); };
    const steps = motion ? setInterval(() => {
      offer = (offer + 1) % offers.length;
      offers.forEach((item, i) => item.toggleAttribute("data-on", i === offer));
    }, 2200) : undefined;

    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(stage);
    document.fonts.ready.then(measure);
    gsap.ticker.add(tick);
    addEventListener("pointermove", move, { passive: true });
    ring.addEventListener("click", click);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(spin);
      clearInterval(steps);
      removeEventListener("pointermove", move);
      ring.removeEventListener("click", click);
      delete root.dataset.scene;
    };
  }, [motion]);

  return <span ref={marker} hidden />;
}
