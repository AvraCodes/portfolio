import type { PointerEvent } from "react";

type Move = (event: PointerEvent<HTMLElement>, dx: number) => void;

// Only the first finger or the mouse drags, so one of each is enough for the whole page.
let from: { x: number; y: number } | undefined, dragging = false;

/** Sideways dragging. `move` also gets the distance since the press. Clicks and up-and-down swipes do nothing. */
export const drag = (move: Move, end: () => void) => ({
  onPointerDown({ isPrimary, button, clientX: x, clientY: y }: PointerEvent<HTMLElement>) {
    if (!isPrimary) return;
    from = button ? undefined : { x, y };
    dragging = false;
  },
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!from || !event.isPrimary) return;
    if (!event.buttons) { from = undefined; return; } // released outside before the drag began
    const dx = event.clientX - from.x, dy = event.clientY - from.y;
    if (!dragging) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dx) <= Math.abs(dy)) { from = undefined; return; } // the visitor is scrolling
      dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    move(event, dx);
  },
  onLostPointerCapture({ target, currentTarget }: PointerEvent<HTMLElement>) {
    if (target !== currentTarget) return; // a finger starts on the picture inside, which loses it when the drag begins
    from = undefined;
    if (dragging) end();
    dragging = false;
  },
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
