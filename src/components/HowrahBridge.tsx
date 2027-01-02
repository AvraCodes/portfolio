"use client";

import { useState, type MouseEvent } from "react";

// Left edge, right edge and height of each ripple in the bridge viewBox.
export const reflection = [
  [742, 861, 198], [753, 848, 204], [778, 863, 211], [758, 834, 218],
  [791, 838, 226], [780, 809, 236], [797, 816, 248],
] as const;

// One cantilever and half the suspended span, mirrored about the river centre.
const heights = [120, 111, 99, 84, 67, 46, 22, 44, 62, 77, 89, 98, 104, 108, 110, 110, 110];
const lowerChord = (i: number) => 133 - Math.max(0, 5 - Math.abs(i - 6)) * 4;
const truss = heights.slice(1).map((top, i) => {
  const x = i * 32;
  const start = heights[i];
  const bottom = lowerChord(i + 1);
  return `M${x} ${start}L${x + 32} ${top}V${bottom}L${x} ${start}M${x + 32} ${top}L${x} ${lowerChord(i)}L${x + 32} ${bottom}V164`;
}).join("");

function Bank() {
  return (
    <>
      <path opacity=".36" fill="currentColor" d="M0 194v-46h30v12h21v-28h9v-8h12v8h8v39h24v-17h17v-31h6v31h10v13h27v-27h18v26h22v-6h19v13h41v9h55v12Z" />
      <g stroke="currentColor" fill="none">
        <path d="M0 164H700M0 169H700M0 172H700" />
        <path d="M180 172v22m16-22v22m168-22v22m20-22v22" strokeWidth="5" />
        <g transform="translate(188 0)">
          <path d={truss} strokeWidth="1.4" />
          <path d="M192 21v143M182 164l10-143 10 143M0 120v44" strokeWidth="3" />
        </g>
      </g>
      <g className="corr__lights" fill="#ffdfa0">
        <path d="M7 154h4v5H7zm11 9h4v5h-4zm40-24h4v6h-4zm11 0h4v6h-4zm-11 13h4v6h-4zm11 15h4v6h-4zm41-8h4v6h-4zm49-12h5v5h-5zm11 0h5v5h-5zm0 11h5v5h-5zm44 8h4v5h-4z" />
        {[92, 206, 276, 348, 412, 476, 540, 604, 668].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path stroke="#ffdfa0" d="M0 164v-10" />
            <circle cy="154" r="15" fill="url(#lamp-glow)" />
            <circle cy="154" r="2.5" />
            <path stroke="#ffdfa0" opacity=".7" strokeWidth="1.5" d="M-7 198h13m-10 6h7m-4 6h8m-11 8h5" />
          </g>
        ))}
        <circle cx="380" cy="22" r="19" fill="url(#lamp-glow)" />
        <circle cx="380" cy="22" r="3" />
      </g>
    </>
  );
}

// Off one bank, back in from the other, and home.
function sail(event: MouseEvent<SVGGElement>) {
  event.stopPropagation();
  const boat = event.currentTarget;
  if (boat.getAnimations().length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  boat.animate([
    { transform: "translateX(0)", easing: "ease-in" },
    { transform: "translateX(900px)", offset: 0.55 },
    { transform: "translateX(-620px)", offset: 0.55, easing: "ease-out" },
    { transform: "translateX(0)" },
  ], 7000);
}

export function HowrahBridge() {
  const [flipped, setFlipped] = useState(false);
  return (
    <svg className="corr__river" data-flip={flipped} onClick={() => setFlipped(!flipped)} viewBox="0 0 1400 260" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="lamp-glow">
          <stop stopColor="#ffce77" stopOpacity=".82" />
          <stop offset="1" stopColor="#ffb753" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="810" cy="95" r="80" fill="var(--red)" />
      <circle className="corr__shadow" cx="843" cy="70" r="74" fill="var(--ink)" />
      <g data-birds="" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M511 40q10-2 17 6 4-10 14-12M557 27q7 0 11 5 3-6 9-7M562 58q6-2 12 3 2-7 9-9" />
      </g>
      <Bank />
      <g transform="translate(1400 0) scale(-1 1)"><Bank /></g>
      <path stroke="currentColor" opacity=".6" d="M0 194h1400" />
      <g stroke="currentColor" opacity=".32">
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <path key={i} strokeDasharray="74 21 118 48 20 8 39 96" strokeDashoffset={i * 127}
            d={`M0 ${199 + i * 7}h1400`} opacity={1 - i / 7} />
        ))}
      </g>
      <path data-reflection="" stroke="var(--red)" strokeWidth="3"
        d={reflection.map(([from, to, y]) => `M${from} ${y}H${to}`).join("")} />
      <g onClick={sail}>
        <g data-ferry="">
          <path fill="transparent" d="M480 180h136v56H480Z" />
          <path fill="currentColor" d="M510 208q35 5 76-2l-12 9h-56Zm13 0 6-11h25l9 10Z" />
        </g>
      </g>
    </svg>
  );
}
