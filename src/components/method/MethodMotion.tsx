"use client";

import { useRef } from "react";
import { useGSAP, useMotion } from "@/lib/motion";

export function MethodMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useGSAP(() => {
    const root = marker.current!.parentElement!;
    if (!motion) { delete root.dataset.still; return; }
    root.classList.add("method-live");
    let dispose: (() => void) | undefined;
    let stopped = false;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import("./timeline").then(({ direct }) => {
        if (!stopped) dispose = direct(root);
      }).catch(() => {
        const next = root.nextElementSibling!, before = next.getBoundingClientRect().top;
        root.classList.remove("method-live");
        root.dataset.still = ""; // gives the scroll length back too
        if (before < innerHeight) scrollBy({ top: next.getBoundingClientRect().top - before, behavior: "instant" });
      });
    }, { rootMargin: "150% 0px" });
    near.observe(root);
    return () => {
      stopped = true;
      near.disconnect();
      dispose?.();
      root.classList.remove("method-live");
    };
  }, { dependencies: [motion], revertOnUpdate: true });

  return <span ref={marker} hidden />;
}
