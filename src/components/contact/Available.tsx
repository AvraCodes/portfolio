"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/contact";
import { useLoop } from "@/lib/motion";

export function Available() {
  const root = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(0);
  useLoop(root, 2400, () => setActive((i) => (i + 1) % contact.available.length));

  useEffect(() => {
    const chip = root.current!.querySelector<HTMLElement>(".available-chip")!;
    const fit = () => { chip.style.width = `${(chip.children[active] as HTMLElement).offsetWidth}px`; };
    fit();
    document.fonts.ready.then(fit);
  }, [active]);

  return (
    <p className="available label" ref={root}>
      <i className="square" /><span>Available for</span>
      <span className="visually-hidden">{contact.available.join(", ")}</span>
      <span className="available-chip" aria-hidden="true">
        {contact.available.map((name, i) => <b key={name} data-on={i === active || undefined}>{name}</b>)}
      </span>
    </p>
  );
}
