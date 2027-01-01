"use client";

import { useState, type CSSProperties } from "react";
import { screens, sites } from "@/content/brewweb-case";
import { clamp, drag } from "./drag";

/** A browser window to pull between phone, tablet and desktop. `step` runs from 0 to 2, in the order of `screens`. */
export function Resize() {
  const [site, setSite] = useState(2);
  const [step, setStep] = useState(2);
  const [held, setHeld] = useState<{ wide: number; step: number; side: number }>(); // how things were when the drag began
  const { id, name, href, changes } = sites[site];
  const near = Math.round(step);

  const pull = (pane: Element, x: number, dx: number) => {
    const box = pane.parentElement!.getBoundingClientRect();
    const [phone, tablet, desktop] = screens.map((screen) => Math.min(box.width, box.height * screen.width / screen.height)); // as in the CSS
    const start = held ?? { wide: pane.getBoundingClientRect().width, step, side: x - dx < box.left + box.width / 2 ? -1 : 1 };
    const wide = start.wide + dx * 2 * start.side; // it grows from the middle, so both edges pull outwards
    setHeld(start);
    setStep(desktop - tablet < 40
      ? clamp(start.step + dx / box.width * 2.5, 0, 2) // a phone has no room to show the real edge moving
      : wide < tablet ? clamp((wide - phone) / (tablet - phone), 0, 1) : clamp(1 + (wide - tablet) / (desktop - tablet), 1, 2));
  };

  return (
    <div className="resize" data-held={held && ""} style={{ "--resize-step": step } as CSSProperties}>
      <div className="resize-top">
        <p className="resize-width" aria-hidden="true"><small>px</small></p>
        <div className="split-picks label">
          <div role="group" aria-label="Site">
            {sites.map((entry, i) => <button key={entry.id} type="button" aria-pressed={site === i} onClick={() => setSite(i)}>{entry.name}</button>)}
          </div>
          <div role="group" aria-label="Screen">
            {screens.map((screen, i) => <button key={screen.id} type="button" aria-pressed={near === i} onClick={() => setStep(i)}>{screen.name}</button>)}
          </div>
        </div>
      </div>
      <div className="resize-stage">
        <div
          className="resize-window handles" data-reveal="marks"
          {...drag((event, dx) => pull(event.currentTarget, event.clientX, dx), () => { setHeld(undefined); setStep(Math.round); })}
        >
          <div className="resize-page" role="img" aria-label={`The ${name} home page on a ${screens[near].name.toLowerCase()}`} key={id}>
            {/* Already the right sizes, so next/image has nothing to add. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {screens.toReversed().map((screen) => <img key={screen.id} data-screen={screen.id} src={`/work/brewweb/sites/${id}-${screen.id}.webp`} alt="" loading="lazy" draggable={false} />)}
          </div>
          <i /><i /><i /><i />
          <span className="resize-edge" aria-hidden="true" />
        </div>
      </div>
      <div className="resize-foot">
        <p aria-live="polite">{changes[near]}</p>
        <a className="button ghost" href={href} target="_blank" rel="noopener">Visit {name} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  );
}
