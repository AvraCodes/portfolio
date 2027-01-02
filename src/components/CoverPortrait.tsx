import Image from "next/image";

// The rear wave spans the cover. InkFlow carries the foreground lines down the page.
export function CoverPortrait() {
  return (
    <>
      <svg className="waves" viewBox="0 0 1000 540" preserveAspectRatio="none" fill="none" stroke="var(--red)" aria-hidden="true">
        {Array.from({ length: 26 }, (_, i) => (
          <path key={i} strokeWidth={1 + i / 19} pathLength="1"
            d={`M-5 ${530-i*.68} C235 ${495+i*1.4} 417 ${610-i*2} 535 ${273+i*6}
              S735 ${88+i*14} 812 ${183+i*6} S944 ${40-i*3} 1005 ${64+i*10}`} />
        ))}
      </svg>
      <svg className="ribbon" viewBox="0 0 1000 540" preserveAspectRatio="none" fill="var(--red)" aria-hidden="true">
        <path d="M-5 522C320 495 411 577 521 241S782 544 1005 65V275C791 550 617 173 531 362S215 515 -5 536Z" />
      </svg>
      <div className="cover__portrait" aria-hidden="true">
        <div className="cover-art">
          <svg className="monogram" viewBox="0 0 640 540" fill="var(--red)">
            <text x="4" y="443" fontSize="480" textLength="255" lengthAdjust="spacingAndGlyphs">A</text>
            <text x="404" y="443" fontSize="480" textLength="230" lengthAdjust="spacingAndGlyphs">P</text>
          </svg>
          <svg className="folds" viewBox="0 0 640 540" fill="var(--red)">
            {Array.from({ length: 17 }, (_, i) => (
              <path key={i} style={{ transform: `rotate(${(i-8)*10}deg)`, transformOrigin: "320px 470px" }} d="M320 470L295 156 320 136 345 156Z" />
            ))}
          </svg>
          <svg className="orbit" viewBox="0 0 640 540" fill="none" stroke="var(--red)" strokeWidth="2">
            {Array.from({ length: 21 }, (_, i) => (
              <ellipse key={i} cx="320" cy="262" rx="311" ry={92+i*4} transform={`rotate(${-39+i*2} 320 262)`} />
            ))}
          </svg>
          <svg className="arcade" preserveAspectRatio="none" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
            {Array.from({ length: 23 }, (_, i) => (
              <path key={i} strokeWidth={1.5+i*.22} pathLength="1"
                d={`M${6+i*9} 540V${318+i*4}a${314-i*9} ${303-i*8} 0 0 1 ${628-i*18} 0V540`} />
            ))}
          </svg>
          <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload />
        </div>
      </div>
    </>
  );
}
