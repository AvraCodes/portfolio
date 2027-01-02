// Cover illustrations use the same two inks as the masthead and portrait.
const red = "var(--red)";
const paper = "var(--paper)";
const ink = "var(--ink)";

function Dialogue() {
  return <>
    {[ink, red].map((color, i) => (
      <g key={color} transform={i ? "rotate(180 320 240)" : undefined}>
        <g data-voice="">
          <path d="M310 52H200a158 158 0 0 0-112 270l-24 94 135-48h111Z" fill={color} />
          {Array.from({ length: 14 }, (_, n) => (
            <path key={n} d={`M310 ${84+n*19}Q${210-n*8} 212 310 ${336-n*16}`} fill="none" stroke={paper} strokeWidth="2" />
          ))}
        </g>
      </g>
    ))}
  </>;
}

function Analysis() {
  return <>
    <circle data-lift="" cx="443" cy="131" r="84" fill={red} />
    <g fill="none" stroke={ink} strokeWidth="2.2">
      {Array.from({ length: 31 }, (_, i) => (
        <path data-line="" key={i} d={`M28 ${290+i*4} C160 ${290+i*4} 165 ${70+i*13} 277 ${191+i*7} S463 ${450-i*10} 612 ${57+i*9}`} />
      ))}
    </g>
    <path d="M28 418H612" stroke={ink} />
  </>;
}

function Privacy() {
  return <>
    <path d="M24 240Q320 -65 616 240Q320 545 24 240Z" fill={ink} />
    <circle cx="320" cy="240" r="142" fill={paper} />
    <g data-iris="">
      <circle cx="320" cy="240" r="128" fill={red} />
      {Array.from({ length: 72 }, (_, i) => (
        <path key={i} transform={`rotate(${i*5} 320 240)`} d="M318 117L320 171 322 117Z" fill={paper} />
      ))}
      <circle cx="320" cy="240" r="74" fill={ink} />
      <circle cx="349" cy="205" r="17" fill={paper} />
    </g>
    <path d="M64 167Q320 -79 576 167M64 313Q320 559 576 313" stroke={ink} fill="none" strokeWidth="2" />
  </>;
}

function Message() {
  return <>
    <g transform="rotate(-9 320 260)">
      <path d="M97 177L320 48 543 177V411H97Z" fill={ink} />
      <g data-lift="">
        <path d="M143 107H497V360H143Z" fill={paper} stroke={ink} strokeWidth="2" />
        <circle cx="320" cy="200" r="77" fill={red} />
        <path d="M306 152H334L325 216H315Z" fill={paper} />
        <circle cx="320" cy="235" r="10" fill={paper} />
      </g>
      <path d="M97 177L320 319 543 177V411H97Z" fill={ink} />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${108 + i*5} 408L${268+i*3} ${292+i*2}M${532-i*5} 408L${372-i*3} ${292+i*2}`} stroke={paper} />
      ))}
      <path d="M97 411L268 286M543 411L372 286" stroke={paper} strokeWidth="2" />
    </g>
  </>;
}

function Flight() {
  return <>
    <g data-dial="" stroke={ink} fill="none" strokeWidth="1.4">
      {[60, 110, 160, 210].map(r => <circle key={r} cx="320" cy="240" r={r} />)}
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} transform={`rotate(${i*6} 320 240)`} d={i%5 ? "M320 31v7" : "M320 31v17"} />
      ))}
      <path d="M320 10V470M60 240H580" strokeDasharray="3 6" />
    </g>
    <g transform="rotate(43 320 240)">
      <g data-flight="">
        <path d="M301 260L258 510H382L339 260Z" fill={red} />
        <path d="M320 52Q334 54 335 91L338 159 469 241V264L338 228 332 312 373 348V360L320 349 267 360V348L308 312 302 228 171 264V241L302 159 305 91Q306 54 320 52Z" fill={ink} stroke={paper} strokeWidth="3" />
      </g>
    </g>
  </>;
}

function Queue() {
  return <>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i} data-step="" transform={`translate(0 ${(5 - i) * 46})`}>
        <path d="M60 118L320 14 580 118 320 222Z" fill={i === 5 ? red : paper} stroke={i === 5 ? red : ink} strokeWidth="3" />
        <path d="M60 118L320 222 580 118V135L320 239 60 135Z" fill={ink} />
        <path d="M320 222L580 118V135L320 239Z" fill={i === 5 ? red : ink} />
      </g>
    ))}
    <path data-step="" d="M177 116L320 59 463 116 320 173Z" stroke={paper} strokeWidth="3" fill="none" />
  </>;
}

function Studio() {
  return <>
    <path d="M145 418V213A175 175 0 0 1 495 213V418Z" stroke={ink} strokeWidth="2" fill="none" />
    <path d="M169 418V213A151 151 0 0 1 471 213V418Z" fill={ink} />
    <circle data-lift="" cx="320" cy="188" r="82" fill={red} />
    <path d="M144 241H496V420H144Z" fill={paper} />
    {Array.from({ length: 15 }, (_, i) => {
      const depth = (i / 14) ** 1.8;
      const edge = 169 - depth * 117;
      return <path data-step="" key={i} d={`M${edge} ${241+174*depth}H${640-edge}`} stroke={ink} strokeWidth={1+depth*15} />;
    })}
  </>;
}

const prints: Record<string, React.ComponentType> = {
  zoya: Dialogue, alvyn: Analysis, adrian: Privacy, coco: Message, skynet: Flight, "job-queue": Queue, brewweb: Studio,
};

export function ProjectPrint({ slug, miniature = false }: { slug: string; miniature?: boolean }) {
  const Print = prints[slug];
  if (!Print) return null;
  const art = <svg data-print={slug} viewBox="0 0 640 480" aria-hidden="true"><Print /></svg>;
  return miniature ? <span className="contents__art">{art}</span> : <div className="project-print">{art}</div>;
}
