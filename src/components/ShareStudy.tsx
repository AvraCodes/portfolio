"use client";

import { useState } from "react";

export function ShareStudy({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this case study link", url);
    }
  }
  return <button className="linkbtn" onClick={copy} aria-live="polite">{copied ? "Link copied" : "Copy link"}</button>;
}
