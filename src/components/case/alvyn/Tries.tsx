"use client";

import { useState } from "react";
import { endings, run, TRIES } from "@/content/alvyn-case";
import { number } from "@/content/projects";

/** The visitor decides what each script does, and Alvyn's own rules decide what happens next. */
export function Tries() {
  const [picked, setPicked] = useState<number[]>([]);
  const { over, says } = run(picked);
  return (
    <div className="tries">
      <div className="tries-top">
        <p className="tries-says" aria-live="polite">{says}</p>
        <div role="group" aria-label="What does the script do?">
          <p className="label">What does the script do?</p>
          {endings.map(({ name }, i) => (
            <button key={name} type="button" className="label" aria-disabled={over} onClick={() => over || setPicked([...picked, i])}>{name}</button>
          ))}
          <button type="button" className="label tries-again" aria-disabled={!picked.length} onClick={() => setPicked([])}>Start over</button>
        </div>
      </div>
      <ol>
        {Array.from({ length: TRIES }, (_, i) => {
          const ending = endings[picked[i] ?? -1], next = !over && i === picked.length, last = over && i === picked.length - 1;
          return (
            <li key={i} data-state={ending ? (ending.failed ? "failed" : "answered") : next ? "next" : undefined}>
              <p className="label"><span>Try {number(i + 1)}</span>{ending?.name ?? (next && "Your pick")}</p>
              {ending && (
                <dl>
                  <dt className="label">The script’s output</dt>
                  <dd>{ending.out}</dd>
                  <dt className="label">{last ? "You get" : "Gemini is told"}</dt>
                  <dd>{last ? (ending.failed ?? ending.out) : ending.told}</dd>
                </dl>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
