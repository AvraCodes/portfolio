"use client";

import { useState } from "react";
import { chat, EVERY, FORMS, WORDS } from "@/content/zoya-case";

/** One line per message. Longer messages end the listening part sooner. */
export function Pace() {
  const [words, setWords] = useState(25);
  const messages = chat(words), first = messages.indexOf("mood") + 1;
  return (
    <div className="pace">
      <div className="pace-top">
        <p className="pace-says" aria-live="polite">First question at message {first}</p>
        <p>Zoya listens for {WORDS} words first. Then every third message brings one question, until all sixteen are asked.</p>
      </div>
      <div className="pace-chart" role="img" aria-label={`A chat of ${messages.length} messages. Zoya only listens to the first ${first - EVERY}, then asks 16 questions.`}>
        {messages.map((kind, i) => <i key={i} data-kind={kind} />)}
      </div>
      <p className="pace-key label" aria-hidden="true">
        <span data-kind="listen">Listening</span><span data-kind="talk">Talking</span>
        {FORMS.map(({ name, about }, i) => <span key={name} data-kind={i ? "worry" : "mood"}>{about}, {name}</span>)}
        <span>{messages.length} messages</span>
      </p>
      <label className="pace-set label">
        <span>Words per message</span>
        <input type="range" min={10} max={80} step={5} value={words} onChange={(event) => setWords(+event.target.value)} aria-valuetext={`${words} words`} />
        <output>{words}</output>
      </label>
    </div>
  );
}
