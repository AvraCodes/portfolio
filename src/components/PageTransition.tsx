import { ViewTransition } from "react";

const types = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" } as const;

// Wraps each page so forward/back navigations slide the page while shared plates morph between routes.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={types} exit={types} default="none">
      <div className="page">{children}</div>
    </ViewTransition>
  );
}
