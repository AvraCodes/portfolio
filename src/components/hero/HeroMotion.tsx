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
  desktop: [{ w: 1, x: 0.501, y: 0.1 }, { w: 0.45, x: 0.74, y: 0.494 }, { w: 1.2, x: 0.537, y: 0.085 }],
  mobile: [{ w: 1, x: 0.623, y: 0.19 }, { w: 0.55, x: 0.654, y: 0.66 }, { w: 1.07, x: 0.623, y: 0.28 }],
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
    const root = document.documentElement, bar = document.querySelector<HTMLElement>(".nav")!, offered = one(".hero-offers");

    let W = 0, H = 0, reach = 0, top = 0, end = 0, run = 1, head = 0, side = 0, tall = 0, nav = 0, list = { right: 0, bottom: 0 }, mobile = false, poses = POSES.desktop;
    const measure = () => {
      mobile = matchMedia("(max-width: 760px) and (orientation: portrait)").matches;
      poses = mobile ? POSES.mobile : POSES.desktop;
      W = stage.clientWidth;
      H = ui.clientHeight;
      tall = stage.clientHeight;
      reach = Math.hypot(W, tall);
      side = Math.max(...cards.map((card) => card.offsetWidth)); // the waiting ones measure nothing
      nav = bar.offsetTop + bar.offsetHeight;
      list = { right: offered.offsetLeft + offered.offsetWidth, bottom: offered.offsetTop + offered.offsetHeight };
      top = section.offsetTop;
      end = top + section.offsetHeight - stage.offsetHeight; // fully covered by the work section
      run = section.offsetHeight - stage.offsetHeight * 2;
      head = figures[0].getBoundingClientRect().width / 3 / (new DOMMatrix(getComputedStyle(figures[0]).transform).a || 1) / RASTER;
      const word = one(".hero-type.difference .hero-build .word:last-child"), line = word.parentElement!;
      const size = parseFloat(getComputedStyle(line).fontSize);
      dot.style.cssText = `left:${line.offsetLeft + word.offsetLeft + word.offsetWidth + size * 0.02}px;top:${line.offsetTop + word.offsetTop + size * 0.69}px;width:${size * 0.14}px;height:${size * 0.14}px`;
      // On narrow, tall screens the head comes down to meet the headline. hero.css does the same for the first pose.
      const meet = (w: number, y: number) => (mobile ? y : Math.max(y, 0.541 - (0.92 * w * head) / H));
      poses = poses.map((pose, i) => (i === 1 ? pose : { ...pose, y: meet(pose.w, pose.y) }));
      // The shoulders end about two heads down. On tall screens the small figure grows until that is below the edge.
      poses[1] = { ...poses[1], w: Math.max(poses[1].w, ((1.03 - poses[1].y) * H) / (2.05 * head)) };
      // On short phones the last head starts below the tags.
      const skills = one(".hero-role ul");
      if (mobile) poses[2] = { ...poses[2], y: Math.max(poses[2].y, (skills.offsetTop + skills.offsetHeight + 8) / H + 0.03) };
      drawn = -1;
    };

    // Letters rise into place from behind their baseline, left to right, and leave together.
    const lines = Object.fromEntries(["im", "name", "build", "ai"].map((id) => [id, all(`[data-line=${id}]`).map((line) => ({ line, letters: [...line.querySelectorAll<HTMLElement>(".letter")] }))]));
    const rise = (id: string, enter: number, leave: number) => {
      for (const { line, letters } of lines[id]) {
        line.style.visibility = enter > 0 && leave < 1 ? "visible" : "hidden";
        letters.forEach((letter, i) => {
          const t = clamp(0, 1, (enter - (i / letters.length) * 0.35) / 0.65);
          letter.style.transform = `translateY(${leave > 0 ? -112 * leave ** 3 : t < 1 ? 112 * 2 ** (-10 * t) : 0}%)`;
        });
      }
    };

    const spin = { angle: 0.08, extra: 0, speed: 0.2, kick: 0 };
    const pointer = { x: 0, y: 0, over: false };
    const lean = { x: 0, y: 0 }; // follows the pointer softly; the whole scene tilts with it
    const coarse = matchMedia("(pointer: coarse)").matches;
    let drawn = -1, flow = -1, scrolled = Math.max(0, scrollY), offer = 0;

    const draw = (p: number, share: number) => {
      const a = inOut(part(p, 0.04, 0.32)), b = inOut(part(p, 0.35, 0.55));
      const at = (key: "w" | "x" | "y") => mix(mix(poses[0][key], poses[1][key], a), poses[2][key], b);
      const w = at("w") * head, unit = W / 1440;
      // The slow rise keeps the picture alive while a scene rests.
      const x = at("x") * W, y = (at("y") - share * 0.03) * H;
      const pose = `translate(${x - 1.5 * w}px, ${y}px) scale(${w / head / RASTER})`;
      figures.forEach((figure) => { figure.style.transform = pose; });

      if (p !== drawn) {
        grid.style.opacity = String(1 - a);
        floor.style.opacity = String(a * (1 - b));

        const wipe = part(p, 0.35, 0.53), r = wipe ** 1.7 * reach;
        const cx = W * (mobile ? 0.54 : 0.36), cy = H * (mobile ? 0.64 : 0.35);
        light.style.visibility = wipe ? "visible" : "hidden";
        light.style.clipPath = wipe < 1 ? `circle(${r}px at ${cx}px ${cy}px)` : "none";
        gsap.set(rim, { attr: { r: wipe < 1 ? r : 0, cx, cy } });

        rise("im", 1, part(p, 0.03, 0.12));
        rise("name", 1, part(p, 0.04, 0.15));
        rise("build", part(p, 0.155, 0.28), part(p, 0.37, 0.45));
        rise("ai", part(p, 0.47, 0.59), 0);
        sentence.forEach((line) => { line.style.opacity = String(1 - part(p, 0.01, 0.07)); });
        dot.style.scale = `${part(p, 0.25, 0.28) * (1 - part(p, 0.36, 0.39))}`;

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
        const size = mobile ? 0.8 : mix(0.68, 1.1, a * (1 - b)); // perspective enlarges the front cards again, and the small ring needs readable names
        const tx = 0.24 + lean.y * 0.05, tz = 0.13 + lean.x * 0.05;
        // Eleven places share the whole list: a card hands over to the next tool behind the head.
        const slots = 11, turn = 2 * Math.PI;
        cards.forEach((card, i) => {
          const slot = i % slots;
          const angle = spin.angle + spin.extra + slot / slots * turn;
          const lap = Math.floor((angle + Math.PI / 2) / turn);
          const count = Math.ceil((cards.length - slot) / slots);
          const hidden = Math.floor(i / slots) !== (lap % count + count) % count;
          if (card.hidden !== hidden) card.hidden = hidden;
          if (hidden) return;
          const cx = Math.cos(angle) * radius, cz = Math.sin(angle) * radius;
          const dy = cz * Math.sin(tx);
          const near = (cz / radius) * lean.x * 16 * unit; // cards in front move more than those behind
          const px = x - near + cx * Math.cos(tz) + dy * Math.sin(tz), py = middle + dy * Math.cos(tz) - cx * Math.sin(tz);
          const pz = cz * Math.cos(tx), scale = (w / head) * size;
          card.style.transform = `translate3d(${px}px, ${py}px, ${pz}px) rotateY(${Math.cos(angle) * 35}deg) scale(${scale})`;
          // Cards fade out before they reach the nav, or the list below it.
          const near3d = 1400 / (1400 - pz), half = side * scale * near3d * 0.5;
          const edge = tall / 2 + (py - tall / 2) * near3d - half, left = W / 2 + (px - W / 2) * near3d - half;
          const limit = p < 0.16 && left < list.right + 10 ? list.bottom : nav;
          const shown = fade * part(edge, limit + 2, limit + 26);
          card.style.opacity = String(shown); // never on the ring itself: that would flatten the 3D scene
          card.style.visibility = shown ? "" : "hidden"; // nothing to hover or click where nothing shows
        });
      } else ring.style.visibility = "hidden";
      drawn = p;
    };

    // At the top the page is stationary. Accumulate upward input between frames
    // so a fast swipe and many small trackpad events use the same speed scale.
    let upward = 0, boost = 0, finger: number | undefined;
    const wheel = (e: WheelEvent) => {
      if (scrollY > 0 || e.ctrlKey || e.deltaY >= 0 || root.hasAttribute("data-intro") || document.querySelector("dialog[open]")) return;
      upward -= e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1);
    };
    const touch = (e: TouchEvent) => {
      const y = e.touches.length === 1 ? e.touches[0].clientY : undefined;
      if (e.type === "touchmove" && finger !== undefined && y !== undefined && scrollY <= 0 &&
          !root.hasAttribute("data-intro") && !document.querySelector("dialog[open]")) {
        upward += Math.max(0, y - finger);
      }
      finger = y;
    };

    const tick = (_: number, ms: number) => {
      // Elastic overscroll and its rebound are not page travel.
      const y = Math.max(0, scrollY);
      const moved = y - scrolled, dt = Math.min(ms, 50) / 1000, share = clamp(0, 1, (y - top) / run);
      scrolled = y;
      if (y > 0) boost = upward = 0;
      if (y > end && drawn === 1) return; // scrolled out of view, and the last picture has put the buttons away
      let p = toProgress(share);
      if (!motion) {
        p = p < 0.1 ? 0 : p < 0.45 ? 0.3 : 1; // three still pictures
        if (p !== drawn) draw(p, 0);
        return;
      }
      const ease = (rate: number) => 1 - Math.exp(-rate * dt);
      spin.kick = y === 0 ? 0 : clamp(-3, 3, spin.kick * (1 - ease(2.4)) + moved * 0.004);
      spin.speed += ((pointer.over ? 0.025 : 0.2) - spin.speed) * ease(2.5);
      boost = Math.min(5, boost * (1 - ease(3.6)) + upward * 0.008);
      upward = 0;
      spin.angle += (spin.speed + spin.kick + boost) * dt;
      // Touch scrolling arrives in uneven steps. Easing towards it keeps the scenes fluid. Lenis does this for the wheel.
      if (coarse && flow >= 0) p = Math.abs(p - flow) < 0.0005 ? p : flow + (p - flow) * ease(14);
      flow = p;
      const leaning = Math.abs(pointer.x - lean.x) + Math.abs(pointer.y - lean.y) > 0.002;
      lean.x += (pointer.x - lean.x) * ease(4);
      lean.y += (pointer.y - lean.y) * ease(4);

      if (p < 0.41 || p !== drawn || leaning || moved) draw(p, share);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = (event.clientX / W) * 2 - 1;
      pointer.y = (event.clientY / H) * 2 - 1;
      pointer.over = !!(event.target as Element).closest?.(".tool");
    };
    const click = () => { if (motion) gsap.to(spin, { extra: "+=6.283185", duration: 1.65, ease: "power2.inOut", overwrite: true }); };
    const steps = motion ? setInterval(() => {
      if (scrollY > end) return; // out of view
      offer = (offer + 1) % offers.length;
      offers.forEach((item, i) => item.toggleAttribute("data-on", i === offer));
    }, 2200) : undefined;

    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(stage);
    document.fonts.ready.then(measure);
    gsap.ticker.add(tick);
    addEventListener("pointermove", move, { passive: true });
    if (motion) {
      addEventListener("wheel", wheel, { passive: true });
      addEventListener("touchstart", touch, { passive: true });
      addEventListener("touchmove", touch, { passive: true });
    }
    ring.addEventListener("click", click);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(spin);
      clearInterval(steps);
      removeEventListener("pointermove", move);
      removeEventListener("wheel", wheel);
      removeEventListener("touchstart", touch);
      removeEventListener("touchmove", touch);
      ring.removeEventListener("click", click);
      delete root.dataset.scene;
    };
  }, [motion]);

  return <span ref={marker} hidden />;
}
