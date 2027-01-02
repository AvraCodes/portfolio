"use client";

import { useRef } from "react";
import { navLinks } from "@/content/chapters";
import { site } from "@/content/site";
import { SoundSwitch } from "./Sound";

/** Phones only. The native dialog brings the focus trap, Escape and the inert page behind it. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current!.close();
  const open = () => {
    dialog.current!.showModal();
    dialog.current!.querySelector<HTMLElement>(".menu-close")!.focus(); // not the sound switch
  };
  return (
    <>
      <button className="menu-open" type="button" aria-haspopup="dialog" onClick={open}>Menu <i aria-hidden="true" /></button>
      <dialog className="menu label" ref={dialog} aria-label="Menu" data-lenis-prevent>
        <div className="menu-top">
          <span className="nav-logo" aria-hidden="true">{site.initials}<i /></span>
          <SoundSwitch />
          <button className="menu-close" type="button" onClick={close}>Close <i aria-hidden="true" /></button>
        </div>
        <nav aria-label="Menu">
          <p>Index</p>
          {navLinks.map(({ id, number, name }) => (
            <a key={id} href={`/#${id}`} onClick={close}><span>{number}</span><b>{name}</b></a>
          ))}
          <a href={site.resume} target="_blank" rel="noopener" onClick={close}><span>PDF</span><b>Résumé</b></a>
          <a href="/film/tall.mp4" data-film onClick={close}><span aria-hidden="true">▶</span><b>Film</b></a>
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.github} aria-label="GitHub">GH</a>
          <a href={site.linkedin} aria-label="LinkedIn">IN</a>
        </div>
      </dialog>
    </>
  );
}
