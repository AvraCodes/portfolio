import type { PointerEvent } from "react";

/** Mouse and touch dragging: calls `move` from the press until the release. */
export const drag = (move: (event: PointerEvent<HTMLElement>) => void, end?: () => void) => ({
  onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    move(event);
  },
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event);
  },
  onLostPointerCapture: end,
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
