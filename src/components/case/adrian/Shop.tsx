"use client";

import { useState } from "react";
import { cost, findings, pages, score } from "@/content/adrian-case";

const points = (n: number) => String(n).replace("0.5", "½");

/** Fix the faults of a test shop one at a time. The score is worked out with the project's own weights. */
export function Shop() {
  const [fixed, setFixed] = useState<number[]>([]);
  const total = score(findings.filter((_, i) => !fixed.includes(i)));
  const last = findings[fixed.at(-1) ?? -1], left = findings.length - fixed.length;
  const says = !fixed.length ? "Fourteen findings on five pages. Press one to fix it."
    : !left ? "Nothing left to fix. That clears Adrian’s checks, not the law."
    : last.fix;
  return (
    <div className="shop">
      <div className="shop-top">
        <p className="shop-score"><span className="visually-hidden">Score: </span><b key={total}>{total}</b><small>/100</small></p>
        <div>
          <p className="shop-says" aria-live="polite">{says}<span className="visually-hidden"> The score is {total}.</span></p>
          <div className="shop-set">
            <button type="button" className="button solid" disabled={!left} onClick={() => setFixed([...fixed, ...findings.map((_, i) => i).filter((i) => !fixed.includes(i))])}>Fix all</button>
            <button type="button" className="button ghost" disabled={!fixed.length} onClick={() => setFixed([])}>Start again</button>
          </div>
        </div>
      </div>
      <div className="shop-pages" tabIndex={0} role="region" aria-label="Pages of the shop">
        {pages.map((page) => (
          <section key={page} aria-label={page}>
            <h4 className="label">{page}</h4>
            {findings.map((finding, i) => finding.page === page && (
              <button key={i} type="button" aria-pressed={fixed.includes(i)} data-result={finding.result} onClick={() => setFixed(fixed.includes(i) ? fixed.filter((n) => n !== i) : [...fixed, i])}>
                <span>{finding.title}</span>
                <b className="label">{fixed.includes(i) ? "Fixed" : finding.result === "tip" ? "Tip" : `−${points(cost(finding))}`}{finding.result === "review" && !fixed.includes(i) && <small>Review</small>}</b>
              </button>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
