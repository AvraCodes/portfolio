import Image from "next/image";

// The rear wave spans the cover. InkFlow carries the lower lines down the page.
export function CoverPortrait() {
  return (
    <>
      <svg className="waves" aria-hidden="true" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
        {Array.from({ length: 32 }, (_, i) => (
          <g key={i} strokeWidth={1 + i / 14}>
            {/* On a stacked cover the strands can enter above the headline. */}
            <path className="waves__side" pathLength="1"
              d={`M-480 470 C-230 ${485-i*3} -82 ${376-i*3.68} 0 ${394-i*7}`} />
            <path className="waves__base" pathLength="1"
              d={`M-1800 520H-320 C-32 ${540-i*1.2} ${-6-i*.6} ${430-i*6.3} 0 ${394-i*7}`} />
            <path pathLength="1"
              d={`M0 ${394-i*7} C148 ${426-i*13} 201 ${-110+i*10} 371 ${166+i*6}
                S558 ${260-i*9} 640 ${54+i*8} C674 ${-31+i*15} 756 ${142+i*8} 1050 210`} />
          </g>
        ))}
      </svg>
      <svg className="monogram" aria-hidden="true" viewBox="0 0 640 540" fill="var(--red)">
        <text x="4" y="443" fontSize="480" textLength="255" lengthAdjust="spacingAndGlyphs">A</text>
        <text x="404" y="443" fontSize="480" textLength="230" lengthAdjust="spacingAndGlyphs">P</text>
      </svg>
      <svg className="ribbon" viewBox="0 0 1000 540" preserveAspectRatio="none" fill="none" stroke="var(--red)" aria-hidden="true">
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} strokeWidth={1.2 + i / 30}
            d={`M-5 ${532-i*.9} C265 ${480+i*2.8} 414 ${620-i*5} 521 ${212+i*8}
              S790 ${630-i*12} 1005 ${54+i*11}`} />
        ))}
      </svg>
      <div className="cover__portrait" aria-hidden="true">
        <div className="cover-art">
          <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload />
        </div>
      </div>
    </>
  );
}
