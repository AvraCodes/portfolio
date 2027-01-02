"use client";

import { useState, type ReactNode } from "react";

const formats = [
  { label: "Form", text: "Sleep quality over the past two weeks" },
  { label: "Conversation", text: "You mentioned some late nights. How have you been sleeping these past two weeks?" },
];

export function ZoyaExample({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState(1);
  return (
    <figure className="dialogue">
      {children}
      <figcaption>
        <div role="group" aria-label="Compare question formats">
          {formats.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}>{label}</button>
          ))}
        </div>
        <p aria-live="polite"><span key={mode}>{formats[mode].text}</span></p>
        <small>Illustrative wording</small>
      </figcaption>
    </figure>
  );
}
