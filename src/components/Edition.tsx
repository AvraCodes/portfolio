"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrintRoom, type PrintItem } from "./PrintRoom";
import { useSwipe } from "./useSwipe";

const editions = ["Waves", "Monogram", "Folds", "Orbit", "Ribbon", "Arcade"];

export function Edition({ children, issue, season }: { children: ReactNode; issue: string; season: string }) {
  const artwork = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const rotationLabel = paused ? "Resume cover rotation" : "Pause cover rotation";

  const swipe = useSwipe(step => {
    setPaused(true);
    setIndex(i => (i + step + editions.length) % editions.length);
  });

  function advance() {
    setIndex(current => (current + 1) % editions.length);
  }

  useEffect(() => {
    if (paused || !artwork.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    let sweep: Animation | undefined;
    function sync() {
      sweep?.cancel();
      window.clearInterval(timer);
      if (visible && !document.hidden && !motion.matches) {
        const duration = 12000;
        sweep = progress.current?.animate(
          [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          { duration, iterations: Infinity },
        );
        timer = window.setInterval(advance, duration);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      sync();
    }, { threshold: 0.5 });
    observer.observe(artwork.current);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      sweep?.cancel();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      window.clearInterval(timer);
    };
  }, [paused]);

  return (
    <div {...swipe} ref={artwork} className="edition" data-edition={index}>
      <div className="cover__dateline intro-fade">
        <span className="edition__progress" aria-hidden="true" ref={progress} />
        <span className="edition__issue">Issue {issue}</span>
        <em>The Data Issue</em>
        <div className="edition__controls">
          <button type="button" onClick={() => { setPaused(true); advance(); }}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M3 6H1v13h11v-2" /><path d="M5 1h12v14H5z" />
              <path d="M8 11l3-5 3 5" />
            </svg>
            Change cover
          </button>
          <button className="edition__rotation" type="button" aria-label={rotationLabel}
            title={rotationLabel} onClick={() => setPaused(value => !value)}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M3 1l9 6-9 6Z" : "M3 2h2v10H3zM9 2h2v10H9z"} />
            </svg>
          </button>
        </div>
        <span className="vh" aria-live={paused ? "polite" : "off"}>{editions[index]} cover</span>
        <span className="edition__season">{season}</span>
      </div>
      {children}
    </div>
  );
}

export function WorkIndex({ children, items }: { children: ReactNode; items: PrintItem[] }) {
  const [layout, setLayout] = useState("Gallery");
  useEffect(() => { ScrollTrigger.refresh(); }, [layout]);

  return (
    <div className="work-index" data-gallery={layout === "Gallery"}>
      <div className="work-index__head">
        <h2 className="sec__title">Selected work</h2>
        <div role="group" aria-label="Project layout">
          {["Gallery", "Prints", "List"].map(name => (
            <button key={name} type="button" aria-pressed={layout === name} onClick={() => setLayout(name)}>{name}</button>
          ))}
        </div>
      </div>
      {layout === "Prints" ? <PrintRoom items={items} /> : children}
      <a className="activity-link" href="#github">GitHub activity ↓</a>
    </div>
  );
}
