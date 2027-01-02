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
