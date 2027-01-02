"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const editions = ["Waves", "Monogram", "Folds"];

export function Edition({ children, issue, season }: { children: ReactNode; issue: string; season: string }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="edition" data-edition={index}>
      <div className="cover__dateline intro-fade">
        <span className="edition__issue">Issue {issue}</span>
        <em>The Data Issue</em>
        <button type="button" onClick={() => setIndex((index + 1) % editions.length)}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M3 6H1v13h11v-2" /><path d="M5 1h12v14H5z" />
            <path d="M8 11l3-5 3 5" />
          </svg>
          Change cover
        </button>
        <span className="vh" aria-live="polite">{editions[index]} cover</span>
        <span className="edition__season">{season}</span>
      </div>
      {children}
    </div>
  );
}

export function WorkIndex({ children }: { children: ReactNode }) {
  const [gallery, setGallery] = useState(true);

  // Changing the index height also moves every scroll-triggered feature below it.
  useEffect(() => { ScrollTrigger.refresh(); }, [gallery]);

  return (
    <div className="work-index" data-gallery={gallery}>
      <div className="work-index__head">
        <h2 className="sec__title">Selected work</h2>
        <div role="group" aria-label="Project layout">
          <button type="button" aria-pressed={gallery} onClick={() => setGallery(true)}>Gallery</button>
          <button type="button" aria-pressed={!gallery} onClick={() => setGallery(false)}>List</button>
        </div>
      </div>
      {children}
    </div>
  );
}
