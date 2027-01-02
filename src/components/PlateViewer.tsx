"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Plate } from "@/content/site";

export function PlateViewer({ plate }: { plate: Plate }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return <>
    <button className="plate__expand" aria-label="View full screenshot" aria-haspopup="dialog"
      onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6" />
      </svg>
    </button>
    <dialog ref={dialog} className="plate__viewer" aria-label="Full screenshot" data-lenis-prevent=""
      onClose={() => setOpen(false)} onClick={e => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}>
      <button className="linkbtn" onClick={() => dialog.current?.close()}>Close</button>
      {open && <Image src={plate.src} alt={plate.alt} unoptimized width={plate.w} height={plate.h} />}
    </dialog>
  </>;
}
