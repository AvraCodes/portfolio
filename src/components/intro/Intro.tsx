"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { Figure, Line, Type } from "@/components/hero/Type";
import { gsap } from "@/lib/motion";
import { timecode } from "@/lib/timecode";
import { chapters, opening } from "./opening";

const Guides = () => <><i className="guide h" /><i className="guide h" /><i className="guide v" /><i className="guide v" /></>;
const name = <Line id="name" words={site.name.toUpperCase().split(" ")} />;
const role = <Line id="ai" words={["AI", "ENGINEER"]} />;

/** Plays once per visitor. The script in layout.tsx decides before first paint by setting data-intro. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement, intro = root.current!;
    if (html.dataset.intro !== "on") return;
    // This script came so late that the CSS fallback has already shown the page: leave it alone.
    if (getComputedStyle(intro).visibility === "hidden") { delete html.dataset.intro; return; }
    intro.style.animation = "none";
    scrollTo(0, 0); // the page may have moved before this script could catch the wheel
    const $ = gsap.utils.selector(intro);
    const [film] = $(".intro-film"), [box] = $(".intro-box"), [size] = $(".intro-box span");
    const [clock] = $(".hud-foot > span"), [bar] = $(".hud-bar > span");

    const seen = () => { try { localStorage.setItem("intro", "seen"); } catch { /* plays again next time */ } };
    const done = () => { seen(); delete html.dataset.intro; };

    const frame = { w: 26, h: 26 };
    const open = () => {
      const x = (innerWidth - frame.w) / 2, y = (innerHeight - frame.h) / 2, r = innerWidth - x, b = innerHeight - y;
      film.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${x}px ${y}px, ${x}px ${b}px, ${r}px ${b}px, ${r}px ${y}px, ${x}px ${y}px)`;
      gsap.set(box, { width: frame.w, height: frame.h });
      size.textContent = `${Math.round(frame.w)} × ${Math.round(frame.h)}`;
    };
    // The way out: a selection box pops up in the middle and grows until the live hero fills the screen.
    const exit = gsap.timeline({ paused: true, onComplete: done })
      .set(box, { autoAlpha: 1 })
      .to(frame, { w: 64, h: 64, duration: 0.24, ease: "back.out(2.4)", onUpdate: open })
      .to(frame, { w: () => innerWidth, h: () => innerHeight, duration: 1.05, ease: "expo.inOut", onUpdate: open }, 0.4)
      .to($("button"), { autoAlpha: 0, duration: 0.2 }, 0.5)
      .to(size, { autoAlpha: 0, duration: 0.2 }, 0.8)
      .to(box, { autoAlpha: 0, duration: 0.3, ease: "none" }, 1.25);

    const play = opening(intro);
    play.eventCallback("onUpdate", () => {
      const t = play.time();
      clock.textContent = timecode(t);
      bar.style.transform = `scaleX(${t / 18})`;
      if (t > 2) seen();
    });
    play.eventCallback("onComplete", () => { exit.play(); });

    let live = true;
    const skip = () => {
      if (exit.time() > 0) return;
      live = false;
      play.pause();
      exit.timeScale(1 / 0.6).play();
    };
    // Any deliberate input skips, and does not also scroll the page underneath.
    let touch = 0;
    const wheel = (event: WheelEvent) => { event.preventDefault(); event.stopPropagation(); if (Math.abs(event.deltaY) > 4) skip(); };
    const start = (event: TouchEvent) => { touch = event.touches[0].clientY; };
    const drag = (event: TouchEvent) => { event.preventDefault(); if (Math.abs(event.touches[0].clientY - touch) > 40) skip(); };
    const key = (event: KeyboardEvent) => { if (!/^(Tab|F\d+)$/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) { event.preventDefault(); skip(); } };
    const focus = (event: FocusEvent) => { if (!intro.contains(event.target as Node)) skip(); };
    const listeners = new AbortController(), { signal } = listeners;
    addEventListener("wheel", wheel, { capture: true, passive: false, signal });
    intro.addEventListener("touchstart", start, { passive: true, signal });
    intro.addEventListener("touchmove", drag, { passive: false, signal });
    addEventListener("keydown", key, { signal });
    document.addEventListener("focusin", focus, { signal });
    $("button")[0].addEventListener("click", skip, { signal });
    exit.eventCallback("onComplete", () => { done(); listeners.abort(); });

    const begin = () => { if (live && play.time() === 0) play.play(); };
    document.fonts.ready.then(begin);
    const late = setTimeout(begin, 900);
    return () => {
      live = false;
      clearTimeout(late);
      listeners.abort();
      play.revert();
      exit.revert();
    };
  }, []);

  return (
    <div className="intro" ref={root}>
      <div className="intro-film" aria-hidden="true">
        <div className="intro-scene intro-hello">
          <div className="hero-grid" />
          <Guides />
          <div className="intro-hey">
            <span className="word">{[..."HEY"].map((letter) => <span className="letter" key={letter}>{letter}</span>)}</span><i />
            <span className="intro-note label">Text / Hello</span>
          </div>
        </div>
        <div className="intro-scene intro-identity">
          <div className="hero-ground" /><div className="hero-grid" />
          <div className="push"><Figure className="dark" /></div>
          <Type blend="burn">{name}</Type>
          <Type blend="difference">{name}</Type>
        </div>
        <div className="intro-scene intro-role">
          <div className="hero-grid" />
          <div className="push"><Figure className="ink" /></div>
          <Guides />
          <Type blend="burn">{role}</Type>
          <Type blend="difference">{role}</Type>
        </div>
        <div className="hud label">
          <div className="hud-frame" /><i /><i /><i /><i />
          <div className="intro-head"><span>{site.initials} / Portfolio 2027</span><span className="intro-chapter">{chapters[0]}</span></div>
          <div className="hud-foot"><span>00:00:00:00</span><span className="hud-place">{site.coordinates}</span><span className="hud-bar"><span /></span></div>
        </div>
      </div>
      <div className="intro-box handles" aria-hidden="true"><i /><i /><i /><i /><span className="label" /></div>
      <button className="intro-skip label" type="button">Skip intro <span aria-hidden="true">→</span></button>
    </div>
  );
}
