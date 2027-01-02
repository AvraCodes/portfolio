"use client";

import { useRef } from "react";
import { gsap, skims, useGSAP, useMotion } from "@/lib/motion";
import type { Slug } from "@/content/projects";
import type { Scene } from "./scenes/player";

const clamp = gsap.utils.clamp(0, 1);

export function WorkMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useGSAP(() => {
    const root = marker.current!.parentElement!;
    const header = root.querySelector("header")!;
    const controller = new AbortController();
    const { signal } = controller;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".work-card"), card => {
      const slug = card.dataset.project as Slug;
      const panel = card.querySelector<HTMLElement>(".work-panel")!;
      const link = card.querySelector<HTMLAnchorElement>(".work-link")!;
      const frame = card.querySelector<HTMLElement>(".work-frame")!;
      const target = card.previousElementSibling as HTMLElement;
      const host = frame.querySelector<HTMLElement>(".work-scene")!;
      const chip = frame.querySelector(".work-selection span")!;
      const leave = () => {
        panel.removeAttribute("data-hover");
        for (const key of ["rx","ry","mx","my","zoom"]) frame.style.removeProperty("--" + key);
      };
      panel.addEventListener("click", e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        // Selecting the text must not open the project, but a picture has no text to select.
        if (!host.contains(e.target as Node) && window.getSelection()?.toString()) return;
        // The picture that was opened grows into the case page (see case.css).
        cards.forEach((other) => { other.frame.style.viewTransitionName = other.frame === frame ? "case" : "none"; });
        if (!link.contains(e.target as Node)) link.click();
      }, { signal });
      link.addEventListener("focus", () => {
        if (link.matches(":focus-visible")) target.scrollIntoView({ block: "start" });
      }, { signal });
      if (motion) {
        panel.addEventListener("pointermove", e => {
          if (e.pointerType !== "mouse") return;
          const box = frame.getBoundingClientRect();
          const x = clamp((e.clientX - box.left) / box.width) * 2 - 1;
          const y = clamp((e.clientY - box.top) / box.height) * 2 - 1;
          panel.setAttribute("data-hover", "");
          frame.style.setProperty("--rx", -6*y+"deg");
          frame.style.setProperty("--ry", 5*x+"deg");
          frame.style.setProperty("--mx", -x+"%");
          frame.style.setProperty("--my", -y+"%");
          frame.style.setProperty("--zoom", "1.025");
        }, { signal });
        panel.addEventListener("pointerleave", leave, { signal });
      }

      let scene: Scene | undefined, loading = false, playing = false;
      let inView = false;
      const visibility = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView && playing) scene?.play(); else scene?.pause();
      });
      if (motion) visibility.observe(frame);
      function update(top: number, height: number, vh: number, fast: boolean) {
        const r = clamp(1 - top / vh);
        const c = clamp((vh - height - top) / vh);
        card.style.setProperty("--r", String(r));
        card.style.setProperty("--c", String(c));
        if (r > .1) card.toggleAttribute("data-open", true);
        // Words that arrive at speed are there at once, and stay settled until the card leaves.
        if (r > .1 && fast && top > -height) card.setAttribute("data-settled", "");
        if (r < .02) { card.removeAttribute("data-open"); card.removeAttribute("data-settled"); }
        playing = !document.hidden && top < vh && top + height > 0;
        if (scene) {
          if (inView && playing) scene.play(); else scene.pause();
        } else if (!loading && top < 3.5 * vh && top + height > -vh) {
          loading = true;
          import("./scenes/studies").then(({ mount }) => {
            if (signal.aborted) return;
            scene = mount(host, slug);
            if (inView && playing) scene.play();
          }).catch(() => { loading = false; }); // The HTML poster remains available offline.
        }
      }
      return { target, card, frame, chip, update,
        destroy() { visibility.disconnect(); leave(); scene?.destroy(); card.removeAttribute("data-open"); card.removeAttribute("data-settled"); card.removeAttribute("style"); },
      };
    });
    const resize = new ResizeObserver(() => {
      const sizes = cards.map(({ frame }) => frame.offsetWidth + " × " + frame.offsetHeight);
      cards.forEach(({ chip }, i) => { chip.textContent = sizes[i]; });
      draw();
    });
    let last = -1;
    function draw(fast = false) {
      last = scrollY;
      const vh = innerHeight;
      const y = header.getBoundingClientRect().top;
      const positions = cards.map(({ target, card }) => [target.getBoundingClientRect().top, card.offsetHeight]);
      if (y < .94*vh) header.toggleAttribute("data-open", true);
      if (y < .94*vh && fast) header.setAttribute("data-settled", "");
      if (y >= vh) { header.removeAttribute("data-open"); header.removeAttribute("data-settled"); }
      cards.forEach((item, i) => item.update(positions[i][0], positions[i][1], vh, fast));
    }
    const refresh = () => draw();
    const tick = (_: number, ms: number) => { if (last !== scrollY) draw(skims(scrollY - last, ms)); };
    if (motion) {
      root.classList.add("work-active");
      draw(root.getBoundingClientRect().top < 0); // the page opened further down
      resize.observe(root);
      document.addEventListener("visibilitychange", refresh, { signal });
      window.addEventListener("resize", refresh, { signal });
      gsap.ticker.add(tick);
    }
    return () => {
      controller.abort();
      resize.disconnect();
      gsap.ticker.remove(tick);
      cards.forEach(c => c.destroy());
      root.classList.remove("work-active");
      header.removeAttribute("data-open");
      header.removeAttribute("data-settled");
    };
  }, { dependencies: [motion], revertOnUpdate: true });
  return <span hidden ref={marker} />;
}
