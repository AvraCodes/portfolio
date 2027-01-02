import Image from "next/image";

// A and P from Bodoni Moda at its display size. Paths, because browsers measure text dashes differently at each size.
const initials = [
  "M73.4 326.4V325.4H183.5V326.4ZM136.6 75.8 228.2 442H252.8V443H152.4V442H190.3L120.3 141.6L44.5 442H86.6V443H10.4V442H43.8L135.9 75.8Z",
  "M521.2 83Q555 83 576.5 95.2Q598.1 107.5 608.4 130Q618.7 152.6 618.7 183.8Q618.7 215 608.4 236.5Q598.1 258 576.6 269.1Q555.1 280.3 521.2 280.3H480.2V442H513.7V443H410.9V442H444.4V84H410.9V83ZM480.2 279.3H521.2Q534.6 279.3 545.1 270.6Q555.6 261.8 562.7 247.5Q569.8 233.2 573.6 216.6Q577.3 199.9 577.3 183.8Q577.3 167.7 573.6 150.3Q569.8 132.9 562.7 117.8Q555.6 102.7 545.1 93.3Q534.7 84 521.2 84H480.2Z",
].map(d => <path key={d} pathLength="1" d={d} />);

// Keep the photograph between the two layers of the cover print.
// Waves and Ribbon run past the 640-wide plate to both screen edges. To the left they taper to a
// strand, Waves under the cover text and Ribbon over it. Each join keeps the direction of the original curve.
export function CoverPortrait() {
  return (
    <div className="cover__portrait" aria-hidden="true">
      <div className="cover-art">
        <svg className="waves" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 32 }, (_, i) => (
            <path key={i} pathLength="1" strokeWidth={.8 + i / 24}
              d={`M-1400 ${518 - i * .3} H-760 C-600 ${518 - i * .3} -480 ${500 - i} -330 ${500 - i}
                C-150 ${500 - i} ${i - 90} ${(374.5 - i * 3.13 - i * i * .0405).toFixed(1)} 0 ${394 - i * 7} C148 ${426 - i * 13} 201 ${-110 + i * 10} 371 ${166 + i * 6} S558 ${260 - i * 9} 640 ${54 + i * 8} C674 ${-31 + i * 15} 760 ${120 + i * 5} 1100 ${150 + i * 5}`} />
          ))}
        </svg>
        <svg className="monogram" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          <clipPath id="initials-clip">{initials}</clipPath>
          <g clipPath="url(#initials-clip)">
            {Array.from({ length: 58 }, (_, i) => (
              <path key={i} pathLength="1" strokeWidth="1.5"
                d={`M0 ${88+i*7}C150 ${40+i*7} 250 ${136+i*7} 360 ${92+i*7}S560 ${40+i*7} 640 ${88+i*7}`} />
            ))}
          </g>
          <g className="outline" strokeWidth="1.2">{initials}</g>
        </svg>
        <svg className="orbit" viewBox="0 0 640 540" fill="none" stroke="var(--red)" strokeWidth="1.5">
          <g>
            {Array.from({ length: 21 }, (_, i) => (
              <ellipse key={i} pathLength="1" cx="320" cy="262" rx="311" ry={92+i*4} transform={`rotate(${-39+i*2} 320 262)`} />
            ))}
          </g>
        </svg>
        <svg className="ribbon" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 20 }, (_, i) => {
            const t = i / 20;
            return (
              <path key={i} pathLength="1" strokeWidth={.9 + t * .5}
                d={`M-1400 ${4*t}H-760C-600 ${4*t} -500 ${2+10*t} -330 ${2+10*t}C${-130+40*t} ${2+10*t} ${-65-45*t} ${5+163*t} 0 ${80+182*t}
                  Q320 ${450+86*t} 640 ${80+182*t}C${705+45*t} ${5+163*t} ${740+60*t} ${8+52*t} ${820+80*t} ${8+52*t}H1100`} />
            );
          })}
        </svg>
        <svg className="arcade" preserveAspectRatio="none" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 23 }, (_, i) => (
            <path key={i} strokeWidth={1.1+i*.05} pathLength="1"
              d={`M${6+i*9} 540V${318+i*4}a${314-i*9} ${303-i*8} 0 0 1 ${628-i*18} 0V540`} />
          ))}
        </svg>
        <div className="cover-cutout">
          <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload crossOrigin="anonymous" />
        </div>
        <svg className="ribbon" viewBox="0 0 640 540" stroke="var(--red)" fill="none">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} pathLength="1" strokeWidth={1.4+i*.05} d={`M-1400 ${5+i*.3}H-760C-600 ${5+i*.3} -500 ${14+i*.7} -330 ${14+i*.7}
              C-90 ${14+i*.7} -110 ${168+i*6.6} 0 ${262+i*8}Q320 ${536+i*12} 640 ${262+i*8}C750 ${168+i*6.6} 800 ${66+i*6} 900 ${66+i*6}H1100`} />
          ))}
        </svg>
        <svg className="waves waves--front" viewBox="0 0 640 540" fill="none" stroke="var(--red)">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} pathLength="1" strokeWidth={.9 + i / 16}
              d={`M-1400 ${527 - i * .3} H-760 C-600 ${527 - i * .3} -480 ${530 - i * 1.5} -330 ${530 - i * 1.5}
                C-170 ${530 - i * 1.5} ${-42 - i * 2} ${(535 - i * 5.9 - i * i * .092).toFixed(1)} -2 ${496 - i * 6} C194 ${305 + i * 3} 403 ${709 - i * 10} 642 ${342 + i * 10} C678 ${287 + i * 13} 830 ${300 + i * 8} 1100 ${330 + i * 6}`} />
          ))}
        </svg>
      </div>
    </div>
  );
}
