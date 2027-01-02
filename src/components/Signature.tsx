"use client";

export function Signature() {
  return (
    <button type="button" className="about__sign" aria-label="Sign again" onClick={(event) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.currentTarget.querySelector("path")!.animate(
        { strokeDasharray: [1, 1], strokeDashoffset: [1, 0] },
        { duration: 1650, easing: "cubic-bezier(0.45, 0, 0.55, 1)" },
      );
    }}>
      <svg className="about__mark" viewBox="0 0 210 102" aria-hidden="true" fill="none" stroke="var(--red)" strokeWidth="2.6" strokeLinecap="round">
        <path pathLength="1" d="M5 77C47 88 95 -3 87 9L59 89C64 66 117 46 90 50Q43 54 34 65C23 80 117 44 136 21L100 95C112 65 146 -2 183 12C223 27 121 64 118 57C113 47 182 43 206 53" />
      </svg>
    </button>
  );
}
