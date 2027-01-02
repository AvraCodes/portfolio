"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { gsap } from "@/lib/motion";
import { hold } from "@/lib/sound";

/** Opens from any link marked data-film. Without JavaScript the link goes to the video file itself. */
export function Film() {
  const root = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = root.current!, video = dialog.querySelector("video")!;
    const open = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("[data-film]");
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const cut = matchMedia("(orientation: portrait)").matches ? "tall" : "wide";
      if (video.error || !video.src.endsWith(`${cut}.mp4`)) {
        video.poster = `/film/${cut}.jpg`;
        video.src = `/film/${cut}.mp4`;
      }
      dialog.showModal();
      video.currentTime = 0;
      video.play().catch(() => { /* the visitor can still press play */ });
      hold(true);
      gsap.ticker.sleep(); // nothing behind the film needs to move
    };
    const close = () => dialog.close();
    const closed = () => {
      video.pause();
      if (document.fullscreenElement) document.exitFullscreen();
      hold(false);
      gsap.ticker.wake();
    };
    document.addEventListener("click", open);
    dialog.addEventListener("close", closed);
    video.addEventListener("ended", close);
    addEventListener("popstate", close); // Back changes the page behind the film
    return () => {
      document.removeEventListener("click", open);
      dialog.removeEventListener("close", closed);
      video.removeEventListener("ended", close);
      removeEventListener("popstate", close);
    };
  }, []);

  return (
    <dialog className="film-player" ref={root} aria-label="Film" aria-describedby="film-about" data-lenis-prevent>
      <p className="visually-hidden" id="film-about">
        An 18 second film with sound and no speech. It introduces {site.name}, AI engineer, shows eight projects, and ends with {site.email}.
      </p>
      <video controls playsInline preload="none" aria-label="Film" />
      <button className="label" type="button" onClick={() => root.current!.close()}>Close film</button>
    </dialog>
  );
}
