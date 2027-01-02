"use client";

import { useState, type MouseEvent } from "react";

// Left edge, right edge and height of each ripple in the bridge viewBox.
const reflection = [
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
      <g data-reflection="" stroke="var(--red)" strokeLinecap="round">
        <path pathLength="1" opacity=".56" strokeWidth="1.5"
          d="M1330 204h-36m-28 0h-9M1242 214h-48m-61 0h-20M1205 201h-14m-32 0h-54M1143 224h-29m-52 0h-10M1090 209h-37m-19 0h-9M1020 201h-21m-39 0h-32M997 219h-40m-40 0h-14M958 209h-42m-16 0h-12M916 229h-25" />
        <path pathLength="1" strokeWidth="3"
          d={reflection.map(([from, to, y]) => `M${to} ${y}H${from}`).join("")} />
      </g>
      <g onClick={sail}>
        <g data-ferry="">
          <path fill="transparent" d="M480 180h136v56H480Z" />
          <path fill="currentColor" d="M510 208q35 5 76-2l-12 9h-56Zm13 0 6-11h25l9 10Z" />
        </g>
      </g>
    </svg>
  );
}
