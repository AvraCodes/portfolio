"use client";

import { useEffect, useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";

const TARGETS = "a:not(.services-row), button:not(.selection), .tool"; // those two already answer by themselves

/** Mouse only: a crosshair that turns into a selection box around whatever can be clicked. */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useMotion();

  useEffect(() => {
    if (!motion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const html = document.documentElement;
    const [cross, box] = root.current!.children as unknown as HTMLElement[];
    const readout = cross.querySelector("span")!, size = box.querySelector("span")!;
    const mouse = { x: 0, y: 0 }, at = { x: 0, y: 0, w: 0, h: 0 };
    let target: HTMLElement | null = null, pull = { x: 0, y: 0 }, pressed = false, open = 0, wait = 0;

    const release = () => {
      if (target?.matches(".button")) target.style.translate = "";
      pull = { x: 0, y: 0 };
    };
    const aim = (next: HTMLElement | null) => {
      if (next === target) return;
      release();
      if (!target && next) Object.assign(at, { x: mouse.x, y: mouse.y, w: 0, h: 0 });
      target = next;
      html.toggleAttribute("data-aim", !!next);
      if (!next?.matches(".button")) return;
      const box = next.getBoundingClientRect(); // the fill starts from the side the pointer came in
      next.style.setProperty("--side", mouse.x > box.left + box.width / 2 ? "100%" : "0%");
    };
    const look = (under: Element | null) => {
      const tip = under?.closest?.<HTMLElement>("[data-tip]")?.dataset.tip;
      cross.toggleAttribute("data-tipped", !!tip);
      readout.textContent = tip ?? `X ${String(Math.round(mouse.x)).padStart(4, "0")} Y ${String(Math.round(mouse.y)).padStart(4, "0")}`;
      aim(under?.closest?.<HTMLElement>(TARGETS) ?? null);
    };
    let resetTimer: number | undefined;
    const resetPress = () => {
      clearTimeout(resetTimer);
      pressed = false;
      cross.removeAttribute("data-pressed");
    };
    const hide = () => { resetPress(); aim(null); delete html.dataset.cursor; };
    const move = (event: PointerEvent) => {
      // A pen or finger brings its own pointer, and an open dialog covers this one.
      if (event.pointerType !== "mouse" || (event.target as Element).closest?.("dialog")) return hide();
      html.dataset.cursor = "on"; // the real pointer hides only once this one is known to work
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      cross.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      cross.toggleAttribute("data-flip", mouse.x > innerWidth - 130);
      look(event.target as Element);
      if (target?.matches(".button")) {
        const rect = target.getBoundingClientRect();
        pull = { x: (mouse.x - (rect.left - pull.x + rect.width / 2)) * 0.22, y: (mouse.y - (rect.top - pull.y + rect.height / 2)) * 0.3 };
        target.style.translate = `${pull.x}px ${pull.y}px`;
      }
    };
    const tick = (_: number, ms: number) => {
      // Things also move, scroll away or get covered under a still mouse.
      if (html.dataset.cursor && (wait -= ms) < 0) {
        wait = 100;
        const under = document.elementFromPoint(mouse.x, mouse.y);
        if (under?.closest("dialog")) hide();
        else look(under);
      }
      const ease = 1 - Math.exp((-20 * Math.min(ms, 50)) / 1000);
      open += ((target ? 1 : 0) - open) * ease;
      if (open < 0.01 && !target) { box.style.visibility = "hidden"; return; }
      const rect = target?.getBoundingClientRect(), pad = pressed ? 3 : 8;
      const goal = rect ? { x: rect.left - pad, y: rect.top - pad, w: rect.width + pad * 2, h: rect.height + pad * 2 } : { x: mouse.x, y: mouse.y, w: 0, h: 0 };
      for (const key of ["x", "y", "w", "h"] as const) at[key] += (goal[key] - at[key]) * ease;
      box.style.visibility = "visible";
      box.style.opacity = String(open);
      box.style.transform = `translate(${at.x}px, ${at.y}px)`;
      box.style.width = `${at.w}px`;
      box.style.height = `${at.h}px`;
      if (rect) size.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
    };

    const listeners = new AbortController(), { signal } = listeners;
    addEventListener("pointermove", move, { passive: true, signal });
    addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      clearTimeout(resetTimer);
      pressed = true;
      cross.setAttribute("data-pressed", "");
    }, { signal });
    addEventListener("pointerup", event => {
      if (!pressed || event.button !== 0) return;
      pressed = false;
      // Leave the X visible for a quick click as well as a held press.
      resetTimer = window.setTimeout(resetPress, 120);
    }, { signal });
    addEventListener("pointercancel", resetPress, { signal });
    addEventListener("blur", hide, { signal });
    html.addEventListener("pointerleave", hide, { signal });
    gsap.ticker.add(tick);
    return () => {
      listeners.abort();
      resetPress();
      gsap.ticker.remove(tick);
      release();
      box.style.visibility = "hidden";
      delete html.dataset.cursor;
      html.removeAttribute("data-aim");
    };
  }, [motion]);

  return (
    <div className="cursor label" ref={root} aria-hidden="true">
      <div className="cursor-cross"><span /></div>
      <div className="cursor-box handles"><i /><i /><i /><i /><span /></div>
    </div>
  );
}
