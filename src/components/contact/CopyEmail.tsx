"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export function CopyEmail() {
  const text = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"" | "copied" | "select">("");

  useEffect(() => {
    if (!state) return;
    const timer = setTimeout(() => setState(""), state === "copied" ? 2000 : 6000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      getSelection()?.selectAllChildren(text.current!); // no clipboard access: leave it selected to copy by hand
      setState("select");
    }
  };

  return (
    <div className="email">
      <button className="selection handles" type="button" onClick={copy} data-state={state || undefined} aria-label={`Copy email address: ${site.email}`}>
        <span className="email-tip label" aria-hidden="true">Email, click to copy</span>
        <span ref={text}>{site.email}</span>
        <i /><i /><i /><i />
        <b className="stamp" aria-hidden="true">Copied</b>
      </button>
      <p className={state === "select" ? "email-help label" : "visually-hidden"} role="status">
        {state === "copied" ? "Email address copied" : state === "select" ? "Copying is blocked here. The address is selected, so copy it by hand." : ""}
      </p>
    </div>
  );
}
