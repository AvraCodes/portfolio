"use client";

import { useEffect, useRef } from "react";
import { scenes } from "@/components/work/scenes";
import type { Scene } from "@/components/work/scenes/player";
import type { Slug } from "@/content/projects";
import { useMotion } from "@/lib/motion";

/** Esc closes the case, and the card's scene plays on at the top of the page. */
export function CaseMotion({ slug }: { slug: Slug }) {
  const marker = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) marker.current!.parentElement!.querySelector<HTMLElement>(".case-close")!.click();
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    if (!motion) return;
    const host = marker.current!.parentElement!.querySelector<HTMLElement>(".case-media .work-scene")!;
    let scene: Scene | undefined, visible = false, left = false;
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) scene?.play(); else scene?.pause();
    });
    seen.observe(host);
    scenes[slug]().then(({ mount }) => {
      if (left) return;
      scene = mount(host);
      if (visible) scene.play();
    }).catch(() => { /* The still picture stays. */ });
    return () => { left = true; seen.disconnect(); scene?.destroy(); };
  }, [motion, slug]);

  return <span hidden ref={marker} />;
}
