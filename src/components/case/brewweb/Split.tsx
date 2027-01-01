"use client";

import { useState, type CSSProperties } from "react";
import { sites } from "@/content/brewweb-case";
import { clamp, drag } from "./drag";

/** Two client sites in one frame, with a divider to drag between them. */
export function Split() {
  const [pair, setPair] = useState([0, 2]);
  const [at, setAt] = useState(50);
  const [held, setHeld] = useState(false);

  // Picking the site that is already on the other side swaps the two.
  const pick = (side: number, site: number) => setPair((now) => now[1 - side] === site ? [now[1], now[0]] : side ? [now[0], site] : [site, now[1]]);

  return (
    <div className="split">
      <div className="split-picks label">
        {["Left", "Right"].map((name, side) => (
          <div key={name} role="group" aria-label={`${name} side`}>
            {sites.map((site, i) => <button key={site.id} type="button" aria-pressed={pair[side] === i} onClick={() => pick(side, i)}>{site.name}</button>)}
          </div>
        ))}
      </div>
      <div
        className="split-stage" data-reveal="marks" data-held={held || undefined} style={{ "--split-at": `${at}%` } as CSSProperties}
        {...drag(({ clientX, currentTarget }) => {
          const box = currentTarget.getBoundingClientRect();
          setHeld(true);
          setAt(clamp((clientX - box.left) / box.width * 100, 0, 100));
        }, () => setHeld(false))}
      >
        {[1, 0].map((side) => {
          const { id, name } = sites[pair[side]];
          return (
            <picture key={side} className={side ? undefined : "split-left"}>
              <source media="(max-width: 760px) and (orientation: portrait)" srcSet={`/work/brewweb/sites/${id}-tablet.webp`} />
              <img src={`/work/brewweb/sites/${id}-desktop.webp`} alt={`The ${name} home page`} loading="lazy" draggable={false} />
            </picture>
          );
        })}
        <div className="split-line handles"><i /><i /><b className="tag" aria-hidden="true">Drag</b></div>
        <input type="range" min="0" max="100" value={Math.round(at)} onChange={(event) => setAt(+event.target.value)} aria-label="Divider" aria-valuetext={`${Math.round(at)}% ${sites[pair[0]].name}`} />
      </div>
    </div>
  );
}
