"use client";

import Link from "next/link";
import { navLinks } from "@/content/chapters";
import { site } from "@/content/site";
import { Menu } from "./Menu";
import { Sound } from "./Sound";
import { setMotion, useMotion } from "@/lib/motion";

export function Nav() {
  const motion = useMotion();
  return (
    <header className="nav label">
      <Link className="nav-logo" href="/" prefetch={false} aria-label={`${site.initials}, ${site.name}, home`}>{site.initials}<i /></Link>
      <nav aria-label="Main">
        {navLinks.map(({ id, name }) => <a key={id} href={`/#${id}`}>{name}</a>)}
      </nav>
      <a className="nav-film" href="/film/wide.mp4" data-film><i aria-hidden="true" />Film</a>
      <a className="nav-resume" href={site.resume} target="_blank" rel="noopener">Résumé <span aria-hidden="true">↗</span></a>
      <button className="nav-motion" type="button" aria-pressed={motion} onClick={() => setMotion(!motion)}>
        <i aria-hidden="true" />Motion <span aria-hidden="true" />
      </button>
      <Sound />
      <Menu />
    </header>
  );
}
