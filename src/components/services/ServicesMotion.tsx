"use client";

import { useRef } from "react";
import { useGSAP, useMotion } from "@/lib/motion";

export function ServicesMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useGSAP(() => {
    if (!motion) return;
    const root = marker.current!.parentElement!;
    root.classList.add("services-live");
    let dispose: (() => void) | undefined;
    let stopped = false;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import("./interactions").then(({ direct }) => {
        if (!stopped) dispose = direct(root);
      }).catch(() => root.classList.remove("services-live"));
    }, { rootMargin: "100% 0px" });
    near.observe(root);
    return () => {
      stopped = true;
      near.disconnect();
      dispose?.();
      root.classList.remove("services-live");
    };
  }, { dependencies: [motion], revertOnUpdate: true });

  return <span ref={marker} hidden />;
}
