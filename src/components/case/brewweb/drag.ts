import type { PointerEvent } from "react";

type Move = (event: PointerEvent<HTMLElement>, dx: number) => void;

// Only the first finger or the mouse drags, so one of each is enough for the whole page.
let from: { x: number; y: number } | undefined, dragging = false;

/** Sideways dragging. `move` also gets the distance since the press. Clicks and up-and-down swipes do nothing. */
export const drag = (move: Move, end: () => void) => ({
  onPointerDown({ isPrimary, button, clientX: x, clientY: y, currentTarget, pointerId }: PointerEvent<HTMLElement>) {
    if (!isPrimary || button) return;
    from = { x, y };
    currentTarget.setPointerCapture(pointerId); // now, as a pull on the edge leaves the element at once
  },
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!from || !event.isPrimary) return;
    const dx = event.clientX - from.x, dy = event.clientY - from.y;
    if (!dragging) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dx) <= Math.abs(dy)) { from = undefined; return; } // the visitor is scrolling
      dragging = true;
    }
    move(event, dx);
  },
  onLostPointerCapture() {
    from = undefined;
    if (dragging) end();
    dragging = false;
  },
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
