"use client";

import { useState } from "react";
import { messages, totals, type Mode } from "@/content/coco-runs";

const says: Record<Mode, string> = {
  rules: "Three scams get through.",
  classifier: "Two false alarms.",
  skeptic: "Every verdict is right.",
};

/** Switch coco's stages off and watch what each one was catching. Every verdict is a recorded one. */
export function Inbox() {
  const [mode, setMode] = useState<Mode>("skeptic");
  const on = { classifier: mode !== "rules", skeptic: mode === "skeptic" };
  const { missed, alarms } = totals[mode];
  return (
    <div className="inbox">
      <div className="inbox-top">
        <p className="inbox-says" aria-live="polite">{says[mode]}</p>
        <div className="inbox-stages label">
          <span>Rules</span>
          <button type="button" role="switch" aria-checked={on.classifier} onClick={() => setMode(on.classifier ? "rules" : "classifier")}>Classifier<i /></button>
          <button type="button" role="switch" aria-checked={on.skeptic} onClick={() => setMode(on.skeptic ? "classifier" : "skeptic")}>Triage + skeptic<i /></button>
        </div>
      </div>
      <ul className="inbox-list" tabIndex={0} aria-label="Test messages">
        {messages.map(({ id, scam, subject, body, runs }, i) => {
          const [level, risk, why] = runs[mode], flagged = level !== "safe";
          const state = scam ? (flagged ? "caught" : "missed") : flagged ? "alarm" : "fine";
          const word = { caught: "Scam", missed: "Got through", alarm: "False alarm", fine: "Safe" }[state];
          return (
            <li key={id} data-state={state}>
              <p className="inbox-body">{subject && <b>{subject}</b>}{body}</p>
              {/* A new key restarts the flip, but only where the verdict changed. */}
              <p className="inbox-verdict label" key={state} style={{ animationDelay: `${i * 45}ms` }}><b>{word}</b><span>Risk {risk}</span></p>
              <p className="inbox-why">{why}</p>
            </li>
          );
        })}
      </ul>
      <p className="inbox-foot label">All 64 messages: <b>{missed}</b> missed, <b>{alarms}</b> false alarms</p>
    </div>
  );
}
