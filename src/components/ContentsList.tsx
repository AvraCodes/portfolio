"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Project } from "@/content/site";
import { QueueDiagram } from "./QueueDiagram";

gsap.registerPlugin(useGSAP);

// The contents page. On a mouse, one floating frame follows the pointer and slides between previews.
export function ContentsList({ items }: { items: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const f = frame.current!;
        const list = root.current!.querySelector("ol")!;
        gsap.set(f, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
        const xTo = gsap.quickTo(f, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(f, "y", { duration: 0.6, ease: "power3" });
        const rTo = gsap.quickTo(f, "rotation", { duration: 0.8, ease: "power3" });
        let lastX = 0;

        const move = (e: PointerEvent) => {
          xTo(e.clientX);
          yTo(e.clientY);
          rTo(gsap.utils.clamp(-4, 4, (e.clientX - lastX) * 0.4));
          lastX = e.clientX;
        };
        const show = (e: PointerEvent) => {
          gsap.set(f, { x: e.clientX, y: e.clientY });
          lastX = e.clientX;
          gsap.to(f, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "expo.out" });
        };
        const hide = () => gsap.to(f, { scale: 0.6, autoAlpha: 0, duration: 0.35, ease: "power2.in" });
        const over = (e: PointerEvent) => {
          const li = (e.target as Element).closest<HTMLElement>("li[data-i]");
          if (!li) return;
          gsap.to(strip.current, { yPercent: (-100 / items.length) * Number(li.dataset.i), duration: 0.7, ease: "expo.out" });
        };

        list.addEventListener("pointerenter", show);
        list.addEventListener("pointerleave", hide);
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerover", over);
        window.addEventListener("scroll", hide, { passive: true });
        return () => {
          list.removeEventListener("pointerenter", show);
          list.removeEventListener("pointerleave", hide);
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerover", over);
          window.removeEventListener("scroll", hide);
        };
      });
    },
    { scope: root },
  );

  return (
    <div className="contents" ref={root}>
      <ol className="contents__list">
        {items.map((p, i) => (
          <li key={p.slug} data-i={i}>
            <a href={`#${p.slug}`}>
              <span className="contents__no">{i + 1}</span>
              <span className="contents__title">{p.title}</span>
              <span className="contents__kind">{p.kind}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="contents__frame" ref={frame} aria-hidden="true">
        <div className="contents__strip" ref={strip}>
          {items.map((p) => (
            <div key={p.slug} className="contents__shot">
              {p.cover ? (
                <Image src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} sizes="360px" />
              ) : (
                <QueueDiagram className="diagram--thumb" uid="qd-thumb" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
