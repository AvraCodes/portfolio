"use client";

import { useEffect, useRef, useState } from "react";
import { useLoop } from "@/lib/motion";

/** "I check for": a small drum of words. The bracket stays put and resizes to the word inside it. */
export function Checks({ words }: { words: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  useLoop(root, 2100, () => setActive((i) => (i + 1) % words.length));

  useEffect(() => {
    const fit = () => root.current!.style.setProperty("--w", `${(root.current!.querySelectorAll("b")[active]).offsetWidth}px`);
    fit();
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [active]);

  const half = Math.floor(words.length / 2);
  return (
    <div className="checks" ref={root}>
      <p className="visually-hidden">I check for {words.join(", ").toLowerCase()}.</p>
      <span className="label" aria-hidden="true">I check for</span>
      <div aria-hidden="true">
        {words.map((word, i) => {
          const at = ((i - active + half + words.length) % words.length) - half; // -2 to 2, 0 is the middle
          return <b key={word} data-at={at} style={{ "--at": at } as React.CSSProperties}>{word}</b>;
        })}
        <i />
      </div>
    </div>
  );
}
