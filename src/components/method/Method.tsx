import { MethodMotion } from "./MethodMotion";
import { method as copy } from "@/content/method";
import { tools } from "@/content/tools";

function Count({ n }: { n: number }) {
  return <span aria-hidden="true" className="method-count label">0{n} / 05</span>;
}

function Frame({ lock = false }: { lock?: boolean }) {
  return (
    <span className="method-frame handles" aria-hidden="true">
      <i /><i /><i /><i />
      <span className="method-tag tag">{lock ? copy.rigour : copy.after}</span>
      {lock && <span className="method-lock tag">
        <svg width="13" height="15" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="1" y="7" width="12" height="8" rx="1" /><path d="M4 7V4a3 3 0 016 0v3" />
        </svg>
        <span>{copy.locked}</span>
      </span>}
    </span>
  );
}

function Letters({ text }: { text: string }) {
  return [...text].map((char, i) => <span className="method-char" key={i}>{char}</span>);
}

export function Method() {
  return (
    <section id="method" className="method-section" aria-label={copy.name}>
      <div className="method-pin">
        <div className="method-roll" aria-hidden="true">
          <div>{[...tools,...tools].map(({name},i) => <div key={i}>{name}</div>)}</div>
        </div>
        <div className="method-beat method-models">
          <Count n={1} />
          <h2 aria-label={copy.models}>{copy.models.split(" ").map((word,i) =>
            <span key={word}>{i > 0 && " "}<span className="method-mask"><span>{word}</span></span>{i === 1 && <br />}</span>
          )}</h2>
          <div className="method-week label" aria-hidden="true">
            <span>{copy.week} <b>52</b></span><span>{tools[51 % tools.length].name}</span>
          </div>
        </div>
        <div className="method-beat method-rigour">
          <Count n={2} />
          <h2 aria-label={copy.rigour+" "+copy.stays+"."}>
            <span className="method-word"><Letters text={copy.rigour} /><Frame lock /></span><br />
            <Letters text={copy.stays} /><span className="method-stop" />
          </h2>
        </div>
        <div className="method-beat method-rename">
          <Count n={3} />
          <h2 aria-label={[copy.lead,copy.after,copy.job].join(" ")}>
            <span className="method-lead"><Letters text={copy.lead}/><i /></span>
            <span className="method-replace">
              <span className="method-data" aria-hidden="true">{copy.before}<i /></span>
              <span className="method-word"><Letters text={copy.after} /><Frame /></span>
            </span>
            {copy.job}
          </h2>
        </div>
        <div className="method-beat method-prompt">
          <Count n={4} />
          <h2 aria-label={"> "+copy.prompt+" "+copy.check+" "+copy.why+" "+copy.answer+"."}>
            <span className="method-type"><b>&gt;</b> {copy.prompt.split(" ").map((word,i) =>
              <span key={i}>{i > 0 && " "}<span className="method-token"><Letters text={word}/></span></span>
            )}</span>
            <span className="method-focus">{copy.check}<br />{copy.why} <span className="method-answer">{copy.answer}<i /></span>.</span>
          </h2>
        </div>
        <div className="method-beat method-paper">
          <Count n={5} />
          <div className="method-echo" aria-hidden="true">
            {Array.from({ length: 8 }, (_,i) => <span key={i}>{copy.quick}</span>)}
          </div>
          <h2 aria-label={copy.quick+" "+copy.sure+" "+copy.right+"."}>
            <span className="method-sure">{copy.sure}</span>
            <span className="method-right"><Letters text={copy.right}/><span className="method-stop" />
              <svg viewBox="0 0 1000 26" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 18 Q146 6 298 13 T601 12 Q772 3 990 14" stroke="currentColor" strokeWidth="9" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h2>
        </div>
        <span className="method-remnant" aria-hidden="true" />
        <div className="method-cursor" aria-hidden="true">
          <i />
          <svg width="19" height="22" viewBox="0 0 19 22">
            <path d="M1 1L17 13L9 14L5 20Z" stroke="var(--ink)" strokeLinejoin="round" fill="var(--lavender)" />
          </svg>
          <span className="tag">{copy.reviewer}</span>
        </div>
      </div>
      <MethodMotion />
    </section>
  );
}
