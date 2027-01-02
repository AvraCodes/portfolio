"use client";

import { useState } from "react";
import { above, file, script } from "@/content/alvyn-case";
import { risks } from "@/content/risks";

/** Change the question, and the script, the chart and the answer follow. */
export function Ask() {
  const [limit, setLimit] = useState(50);
  return (
    <div className="ask">
      <p className="ask-says">How many messages score above {limit}?</p>
      <label className="ask-set label">
        <span>Change the number</span>
        <input type="range" min={0} max={95} step={5} value={limit} onChange={(event) => setLimit(+event.target.value)} />
        <output>{limit}</output>
      </label>
      <div className="ask-work">
        <div>
          <h4 className="label">What Gemini is told about the file</h4>
          <pre>{file}</pre>
          <h4 className="label">The script</h4>
          <pre>{script(limit)}</pre>
        </div>
        <div>
          <div className="ask-chart" role="img" aria-label={`Scores of 64 made-up messages. ${above(limit)} are above ${limit}.`} style={{ "--limit": `${limit}%` } as React.CSSProperties}>
            {risks.map((risk, i) => <i key={i} data-above={risk > limit || undefined} style={{ height: `${risk}%` }} />)}
          </div>
          <h4 className="label">What comes back</h4>
          <p className="ask-answer" aria-live="polite">{`{"above_${limit}": `}<b>{above(limit)}</b>{"}"}</p>
        </div>
      </div>
    </div>
  );
}
