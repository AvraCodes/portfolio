"use client";

import { useState } from "react";
import { buttons, DECLARED } from "@/content/sidestep-case";

/** Press a button and follow its bit: through macOS, through Sidestep, or nowhere. */
export function Mouse() {
  const [pressed, setPressed] = useState(3);
  const [on, setOn] = useState(true);
  const [count, setCount] = useState(0);
  const { name, mask, does, how } = buttons[pressed], lost = pressed >= DECLARED && !on;
  const again = () => setCount((n) => n + 1);

  return (
    <div className="sidestep" data-lost={lost || undefined}>
      <div className="sidestep-mouse" role="group" aria-label="Mouse buttons">
        {buttons.map((button, i) => (
          <button key={button.name} type="button" className="label" data-button={i + 1} aria-pressed={i === pressed} onClick={() => { setPressed(i); again(); }}><span>{button.name}</span></button>
        ))}
      </div>
      <div className="sidestep-wire">
        <div className="sidestep-top label">
          <p>The mouse sends <code>01 <b>{mask}</b> 00 00 00 00 00</code></p>
          <button type="button" role="switch" aria-checked={on} onClick={() => { setOn(!on); again(); }}>Sidestep<i /></button>
        </div>
        <ol className="sidestep-bits" aria-label="Button bits">
          {buttons.map((button, i) => (
            <li key={button.name} data-on={i === pressed || undefined}>
              <b>{i === pressed ? 1 : 0}</b><span className="label">{button.name}</span>
              {i === pressed && <i key={count} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className="sidestep-gate label"><span>macOS reads three</span><span data-off={!on || undefined}>{on ? "Sidestep reads two" : "Nobody reads these"}</span></div>
        <div className="sidestep-out" aria-live="polite">
          <p key={`${count}`}>{lost ? "Nothing" : does}</p>
          <span>{lost ? `The mouse declared three buttons, so macOS drops the ${name} bit.` : how}</span>
        </div>
      </div>
    </div>
  );
}
