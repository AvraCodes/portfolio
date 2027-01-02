"use client";

import { useState } from "react";
import styles from "./ProjectDemo.module.css";

function Analysis() {
  const [step, setStep] = useState(0);
  return <>
    <p>Which month had the most orders?</p>
    <div className={styles.actions}>
      {["Orders", "Python", "Chart"].map((label, i) =>
        <button key={label} aria-pressed={step === i} onClick={() => setStep(i)}>{label}</button>)}
    </div>
    <div aria-live="polite">
      {step === 0 && "January · 32 orders, February · 68 orders, March · 44 orders"}
      {step === 1 && <code>df.groupby("month")["orders"].sum().plot.bar()</code>}
      {step === 2 && <>
        {[32, 68, 44].map((count, i) => <div className={styles.row} key={count}>
          {["Jan", "Feb", "Mar"][i]} <span style={{ width: count + "%" }} /> {count}
        </div>)}
        February led with 68 orders.
      </>}
    </div>
  </>;
}

function Consent() {
  const [fixed, setFixed] = useState(false);
  return <>
    <p>Test shop · Newsletter signup</p>
    <label><input type="checkbox" checked={!fixed} disabled /> Send me offers</label>
    <p aria-live="polite">{fixed ? "The visitor chooses whether to opt in." : "Finding 01 / The shop checked the box before the visitor made a choice."}</p>
    <button onClick={() => setFixed(!fixed)}>{fixed ? "Restore original" : "Apply suggested fix"}</button>
  </>;
}

function Inbox() {
  const [urgent, setUrgent] = useState(true);
  return <>
    <div className={styles.actions}>
      <button aria-pressed={urgent} onClick={() => setUrgent(true)}>Delivery fee</button>
      <button aria-pressed={!urgent} onClick={() => setUrgent(false)}>Delivery update</button>
    </div>
    <div aria-live="polite">
      <blockquote>{urgent ? "Pay ₹25 within 12 hours to release your parcel." : "Your parcel was delivered at 2 pm."}</blockquote>
      {urgent ? "Warning / A payment request comes with a tight deadline." : "No payment request or deadline in this example."}
    </div>
  </>;
}

function Dispatch() {
  const [defect, setDefect] = useState(true);
  return <>
    <p>Flight 07 · Scheduled</p>
    <p aria-live="polite">{defect ? "Dispatch blocked / One open maintenance defect." : "Defect resolved / The aircraft can proceed to the next check."}</p>
    <button onClick={() => setDefect(!defect)}>{defect ? "Resolve defect" : "Report defect"}</button>
  </>;
}

function Mouse() {
  const [page, setPage] = useState(1);
  return <>
    <p>Press a side button to move through a sample browser history.</p>
    <div className={styles.actions}>
      <button disabled={!page} onClick={() => setPage(page - 1)}>← Back</button>
      <button disabled={page === 2} onClick={() => setPage(page + 1)}>Forward →</button>
    </div>
    <p aria-live="polite">Page {page + 1} / 3 · {["Home", "Projects", "Contact"][page]}</p>
  </>;
}

function Studio() {
  const [width, setWidth] = useState(90);
  return <>
    <label>Resize the sample café menu · {width}%
      <input type="range" min="40" max="100" value={width} onChange={e => setWidth(Number(e.target.value))} />
    </label>
    <div className={styles.menu} style={{ width: width + "%" }}>
      <em>Noir Café</em>
      <span>Espresso</span><span>Cold brew</span><span>Flat white</span>
    </div>
  </>;
}

const examples: Record<string, React.ComponentType> = {
  alvyn: Analysis, adrian: Consent, coco: Inbox, skynet: Dispatch, sidestep: Mouse, brewweb: Studio,
};

export function ProjectDemo({ slug }: { slug: string }) {
  const Example = examples[slug];
  if (!Example) return null;
  return (
    <section className="case__sec" data-head="Interactive example">
      <h2 className="case__label">Interactive example</h2>
      <div className={`case__copy demo ${styles.demo}`}>
        <small>Simulation · Sample data</small>
        <Example />
      </div>
    </section>
  );
}
