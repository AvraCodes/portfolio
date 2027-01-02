"use client";

import { useState } from "react";
import { CLICKS, presses, trace } from "@/content/sidestep-case";

const END = 950, at = (ms: number) => `${(ms / END) * 100}%`;
// The raw signal as one stepped line: high while the contact is closed.
const line = trace.reduce((path, [ms, down]) => `${path}H${ms}V${down ? 4 : 96}`, "M-20 96") + `H${END}`;

/** Move the filter and see which presses get through. The trace is made up; the rule is Sidestep's. */
export function Bounce() {
  const [wait, setWait] = useState(150);
  const sent = presses(wait), wrong = sent.length - CLICKS.length;
  return (
    <div className="bounce">
      <div className="bounce-top">
        <p className="bounce-says" aria-live="polite">3 clicks, {sent.length} sent</p>
        <p>{wrong > 0 ? "Too short. Late bounces go through as extra clicks." : wrong < 0 ? "Too long. The quick second click is lost." : "Each click sends Back once."}</p>
      </div>
      <div className="bounce-chart" aria-hidden="true">
        {sent.map((ms) => <i key={ms} style={{ left: at(ms), width: at(wait) }} />)}
        <svg viewBox={`0 0 ${END} 100`} preserveAspectRatio="none"><path d={line} /></svg>
        {sent.map((ms) => <b key={ms} className="label" data-extra={!CLICKS.includes(ms) || undefined} style={{ left: at(ms) }}>Back</b>)}
      </div>
      <label className="bounce-set label">
        <span>Ignore presses for</span>
        <input type="range" min={50} max={300} step={10} value={wait} onChange={(event) => setWait(+event.target.value)} aria-valuetext={`${wait} milliseconds`} />
        <output>{wait} ms</output>
      </label>
    </div>
  );
}
