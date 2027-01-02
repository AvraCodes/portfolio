"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function CoverStory() {
  const [answer, setAnswer] = useState<"scam" | "genuine" | null>(null);

  // Revealing the explanation can move the sections below the cover.
  useEffect(() => {
    if (answer) ScrollTrigger.refresh();
  }, [answer]);

  return (
    <aside className="story intro-fade" aria-labelledby="story-title">
      <p className="story__label">Cover story · coco</p>
      <h2 id="story-title">Would you pay <em>₹25?</em></h2>
      <p className="story__message">
        “Your parcel is on hold. <mark>Pay ₹25</mark> for redelivery <mark>within 12 hours.</mark>”
      </p>
      <div className="story__choices" role="group" aria-label="Classify this sample message">
        <button aria-pressed={answer === "scam"} onClick={() => setAnswer("scam")}>Scam</button>
        <button aria-pressed={answer === "genuine"} onClick={() => setAnswer("genuine")}>Genuine</button>
      </div>
      <p className="story__result" aria-live="polite">
        {answer && <>
          <strong>{answer === "scam" ? "You spotted it." : "It’s a scam."}</strong>{" "}
          A small fee feels harmless. The deadline rushes you into paying.
        </>}
      </p>
      <Link href="/work/coco" transitionTypes={["nav-forward"]}>How coco spots scams <span aria-hidden="true">↗</span></Link>
    </aside>
  );
}
