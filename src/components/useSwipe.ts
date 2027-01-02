import { useRef, type Touch, type TouchEvent } from "react";

// Only horizontal, single-finger gestures. Leave scrolling and zoom to the browser.
export function useSwipe(move: (step: number) => void) {
  const origin = useRef<Touch | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      origin.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchCancel() { origin.current = null; },
    onTouchEnd(event: TouchEvent) {
      const start = origin.current;
      origin.current = null;
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
        move(dx < 0 ? 1 : -1);
      }
    },
  };
}
