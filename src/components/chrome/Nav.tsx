"use client";

import Link from "next/link";
import { navLinks } from "@/content/chapters";
import { site } from "@/content/site";
import { setMotion, useMotion } from "@/lib/motion";

export function Nav() {
  const motion = useMotion();
  return (
    <header className="nav label">
      <Link className="nav-logo" href="/" aria-label={`${site.name}, home`}>{site.initials}<i /></Link>
      <nav aria-label="Main">
        {navLinks.map(({ id, name }) => <a key={id} href={`/#${id}`}>{id === "work" ? "Work" : name}</a>)}
      </nav>
      <button className="nav-motion" type="button" aria-pressed={motion} onClick={() => setMotion(!motion)}>
        <i aria-hidden="true" />Motion <span aria-hidden="true">{motion ? "on" : "off"}</span>
      </button>
    </header>
  );
}
