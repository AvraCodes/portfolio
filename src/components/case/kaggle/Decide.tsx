"use client";

import { useState } from "react";
import { decide, groups, move } from "@/content/kaggle-case";

/** Move the four scores of an invented comment. The model's real thresholds decide which group wins. */
export function Decide() {
  const [scores, setScores] = useState([42, 7, 38, 13]);
  const [tuned, setTuned] = useState(true);
  const winner = decide(scores, tuned), changed = winner !== decide(scores, false);
  return (
    <div className="decide">
      <div className="decide-top">
        <p className="decide-says" aria-live="polite">{groups[winner].name}</p>
        <div>
          <p>{changed ? `On raw scores this would be ${groups[decide(scores, false)].name.toLowerCase()}. The thresholds tip it over.` : tuned ? "The raw scores give the same answer here." : "The highest raw score wins."}</p>
          <button type="button" role="switch" className="label" aria-checked={tuned} onClick={() => setTuned(!tuned)}>Thresholds<i /></button>
        </div>
      </div>
      <div className="decide-rows">
        {groups.map(({ name, threshold }, i) => (
          <label key={name} data-group={name} data-wins={i === winner || undefined}>
            <span>{name}</span>
            <input type="range" min={0} max={100} value={Math.round(scores[i])} onChange={(event) => setScores(move(scores, i, +event.target.value))} aria-valuetext={`${Math.round(scores[i])} percent`} style={{ "--at": `${scores[i]}%` } as React.CSSProperties} />
            <output className="label">{Math.round(scores[i])}%{tuned && <> ÷ {threshold.toFixed(2)} = <b>{Math.round(scores[i] / threshold)}</b></>}</output>
          </label>
        ))}
      </div>
    </div>
  );
}
