"use client";

import type { MouseEvent } from "react";

// Two words in the story do what they say when tapped.
const live = /(mutes|doberman)/;
let timer: number | undefined;

// Delegated, because the scroll reveal (Motion.tsx) splits this text into word spans.
function act({ target, currentTarget }: MouseEvent<HTMLElement>) {
  const word = (target as Element).closest<HTMLElement>("[data-word]")?.dataset.word;
  if (!word) return;
  currentTarget.dataset.act = word;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => delete currentTarget.dataset.act, 2400);
}

function Doberman() {
  return (
    <i className="story__dog" aria-hidden="true">
      <svg viewBox="0 0 64 66">
        <g stroke="var(--paper)" strokeWidth="3" strokeLinejoin="round" paintOrder="stroke" fill="var(--ink)">
          <path d="M23 40L17 68H47L41 40Z" />
          <path d="M16 3L26 19Q32 17 38 19L48 3Q52 17 46 28L40 43Q38 49 32 49T24 43L18 28Q12 17 16 3Z" />
        </g>
        <path fill="var(--red)" d="M20.4 54H43.6L44.7 59H19.3ZM30.2 44.5h3.8q.5 5.5-1.9 5.5t-1.9-5.5Z" />
        <g fill="var(--paper)">
          <circle cx="26" cy="29" r="2.3" />
          <circle cx="38" cy="29" r="2.3" />
          <path d="M29 37.5h6l-3 3.2Z" />
        </g>
        <path fill="none" stroke="var(--paper)" strokeLinecap="round" strokeWidth="1.1" d="M32 40.5v2.5M27 42.5Q29.5 45 32 43 34.5 45 37 42.5M24 23.5l3-.8M40 23.5l-3-.8" />
        <g fill="var(--ink)"><circle cx="26.5" cy="29.3" r="1.2" /><circle cx="37.5" cy="29.3" r="1.2" /></g>
      </svg>
    </i>
  );
}

export function Story({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="about__copy" onClick={act}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {paragraph.split(live).map((part) => live.test(part) && part.length < 9
            ? <button key={part} type="button" data-word={part}>{part}{part === "doberman" && <Doberman />}</button>
            : part)}
        </p>
      ))}
    </div>
  );
}
