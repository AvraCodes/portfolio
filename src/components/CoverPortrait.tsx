import Image from "next/image";

// Both passes of the print share the portrait’s 640 × 540 coordinate system.
export function CoverPortrait() {
  return (
    <>
      <svg className="waves waves--back" aria-hidden="true" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
        <defs>
          <linearGradient id="upper-ink" gradientUnits="userSpaceOnUse" x1="-260" x2="0">
            <stop stopColor="var(--red)" stopOpacity=".16" />
            <stop offset="1" stopColor="var(--red)" />
          </linearGradient>
          <linearGradient id="cover-ink" gradientUnits="userSpaceOnUse" x1="-260" x2="660">
            <stop stopColor="var(--red)" stopOpacity=".16" />
            <stop offset=".28" stopColor="var(--red)" />
            <stop offset=".85" stopColor="var(--red)" />
            <stop offset=".906" stopColor="var(--red)" stopOpacity=".08" />
            <stop offset="1" stopColor="var(--red)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 32 }, (_, i) => {
          const curve = `C148 ${426-i*13} 201 ${-110+i*10} 371 ${166+i*6}
            S558 ${260-i*9} 640 ${54+i*8} C674 ${-31+i*13} 756 ${142+i*4} 980 210`;
          return (
            <g key={i} strokeWidth={1 + i / 14}>
              <path className="waves__side" pathLength="1"
                d={`M-190 ${420-i*3} C-115 ${440-i*3} -82 ${376-i*3.68} 0 ${394-i*7} ${curve}`} />
              <path className="waves__base" stroke="url(#upper-ink)" pathLength="1"
                d={`M-1250 ${515-i*.3} C-120 ${518-i*.45} -94 ${510-i*.6} -54 ${432-i*2}
                  C-14 ${370-i*3.4} -23 ${389-i*6.07} 0 ${394-i*7} ${curve}`} />
            </g>
          );
        })}
      </svg>
      <svg className="waves waves--return" aria-hidden="true" viewBox="0 0 640 540" fill="none" stroke="url(#cover-ink)">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} pathLength="1" strokeWidth={1.1 + i / 10}
            d={`M-1250 ${536-i*.5} C-210 ${535-i*.25} -95 ${552-i*4} 0 ${511-i*4}
              C194 ${409-i*3} 403 ${562-i*.5} 642 ${426+i*5}
              C734 ${304+i*13} 830 ${425+i*5} 980 ${430+i*3}`} />
        ))}
      </svg>
      <svg className="monogram" aria-hidden="true" viewBox="0 0 640 540" fill="var(--red)">
        <text x="4" y="443" fontSize="480" textLength="255" lengthAdjust="spacingAndGlyphs">A</text>
        <text x="404" y="443" fontSize="480" textLength="230" lengthAdjust="spacingAndGlyphs">P</text>
      </svg>
      <svg className="ribbon" viewBox="0 0 1000 540" preserveAspectRatio="none" fill="none" stroke="var(--red)" aria-hidden="true">
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} strokeWidth={1.2 + i / 30} pathLength="1"
            d={`M-5 ${532-i*.9} C265 ${480+i*2.8} 414 ${620-i*5} 521 ${212+i*8}
              S790 ${630-i*12} 1005 ${54+i*11}`} />
        ))}
      </svg>
      <svg className="halo" aria-hidden="true" viewBox="0 0 640 540" fill="none" stroke="url(#upper-ink)">
        {Array.from({ length: 23 }, (_, i) => {
          const arc = `C${580+i*6} ${146-i*5} ${540+i*11} ${530-i*9} 928 ${530-i*9}`;
          return (
            <g key={i} strokeWidth={1.4 + i / 24}>
              <path className="waves__side"
                d={`M-178 ${530-i} C${100-i*11} ${530-i} ${60-i*6} ${146-i*5} 320 ${146-i*5} ${arc}`} />
              <path className="waves__base"
                d={`M-1250 ${530-i} H-110 Q${78-i*4} ${530-i} ${112-i*5} ${450-i*4}
                  C${180-i*6} ${290-i*10} ${138-i*5} ${146-i*5} 320 ${146-i*5} ${arc}`} />
            </g>
          );
        })}
      </svg>
      <svg className="plume" aria-hidden="true" viewBox="0 0 640 540" fill="none" stroke="url(#upper-ink)">
        {Array.from({ length: 27 }, (_, i) => (
          <path key={i} pathLength="1" strokeWidth={1.15 + i / 22}
            d={`M-1250 ${528-i*.65} C-60 ${490+i} -44 ${542-i} 0 ${454-i*7}
              C94 ${266-i*15} 286 ${198+i*13} 396 323
              C560 ${509-i*14} 550 ${156+i*9} 926 ${26+i*18}`} />
        ))}
      </svg>
      <div className="cover__portrait" aria-hidden="true">
        <div className="cover-art">
          <div className="cover-cutout">
            <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload />
          </div>
        </div>
      </div>
    </>
  );
}
