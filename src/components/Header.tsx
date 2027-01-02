"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export type RunningHead = { name: string; dark: boolean };

// The fixed header doubles as a magazine running head: the centre shows the section you're reading.
export function Header() {
  const home = usePathname() === "/";
  const [head, setHead] = useState<RunningHead>({ name: "The Data Issue", dark: false });

  useEffect(() => {
    const on = (e: Event) => setHead((e as CustomEvent<RunningHead>).detail);
    window.addEventListener("runninghead", on);
    return () => window.removeEventListener("runninghead", on);
  }, []);

  const to = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <header className="hdr" data-home={home} data-dark={head.dark}>
      <Link href="/" className="wordmark" aria-label={`${site.name}, back to the cover`}>
        A<span>VRA </span>P<span>AUL</span>
      </Link>
      <p className="hdr__head" aria-hidden="true">
        <span key={head.name}>{head.name}</span>
      </p>
      <nav className="hdr__nav" aria-label="Primary">
        <Link href={to("#contents")}>Work</Link>
        <Link href={to("#letter")} className="hdr__about">
          About
        </Link>
        <a href={site.github} target="_blank" rel="noopener">GitHub</a>
        <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href={site.resume} target="_blank" rel="noopener">
          Résumé
        </a>
      </nav>
      <span className="hdr__progress" aria-hidden="true" />
    </header>
  );
}
