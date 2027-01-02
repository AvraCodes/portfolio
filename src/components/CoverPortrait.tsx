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
          <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload />
        </div>
      </div>
    </>
  );
}
