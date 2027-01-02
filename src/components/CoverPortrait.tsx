import Image from "next/image";

// Keep the photograph between the two layers of the cover print.
export function CoverPortrait() {
  return (
    <div className="cover__portrait" aria-hidden="true">
      <div className="cover-art">
        <svg className="waves" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 32 }, (_, i) => (
            <path key={i} strokeWidth={1 + i / 14}
              d={`M0 ${394 - i * 7} C148 ${426 - i * 13} 201 ${-110 + i * 10} 371 ${166 + i * 6} S558 ${260 - i * 9} 640 ${54 + i * 8}`} />
          ))}
        </svg>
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
        <svg className="ribbon" viewBox="0 0 640 540" fill="var(--red)">
          <path d="M0 80Q320 450 640 80V262Q320 536 0 262Z" />
        </svg>
        <svg className="arcade" preserveAspectRatio="none" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 23 }, (_, i) => (
            <path key={i} strokeWidth={1.5+i*.22} pathLength="1"
              d={`M${6+i*9} 540V${318+i*4}a${314-i*9} ${303-i*8} 0 0 1 ${628-i*18} 0V540`} />
          ))}
        </svg>
        <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload />
        <svg className="ribbon" viewBox="0 0 640 540" stroke="var(--red)" fill="none">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} strokeWidth={1+i*.3} d={`M0 ${262+i*8}Q320 ${536+i*12} 640 ${262+i*8}`} />
          ))}
        </svg>
        <svg className="waves waves--front" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} strokeWidth={1.1 + i / 10}
              d={`M-2 ${496 - i * 6} C194 ${305 + i * 3} 403 ${709 - i * 10} 642 ${342 + i * 10}`} />
          ))}
        </svg>
      </div>
    </div>
  );
}
