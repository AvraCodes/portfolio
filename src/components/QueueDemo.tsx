"use client";

import { useState } from "react";
import styles from "./QueueDemo.module.css";

// A deterministic walkthrough. No jobs are submitted to a real worker.
const steps = [
  {
    status: ["Waiting", "Waiting", "Waiting"],
    note: "The report arrived first, but the payment receipt has higher priority.",
    action: "Run next job",
  },
  {
    status: ["Waiting", "Retry pending", "Waiting"],
    note: "The worker picked the receipt first. The email service timed out.",
    action: "Retry receipt",
  },
  {
    status: ["Waiting", "Dead-letter queue", "Waiting"],
    note: "The retry failed. The receipt is set aside for review so other jobs can continue.",
    action: "Run next job",
  },
  {
    status: ["Complete", "Dead-letter queue", "Waiting"],
    note: "The report finished. The low-priority backup is next.",
    action: "Run next job",
  },
  {
    status: ["Complete", "Dead-letter queue", "Complete"],
    note: "The backup finished. The failed receipt is still available for review.",
    action: "Reset demo",
  },
];

const jobs = [
  ["Export report", "Normal"],
  ["Email receipt", "High"],
  ["Back up files", "Low"],
];

export function QueueDemo() {
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <section className={styles.queue} id="queue-demo" aria-label="Interactive job queue">
      <h2>Job monitor</h2>
      <table>
        <thead><tr><th>Sample job</th><th>Priority</th><th>Status</th></tr></thead>
        <tbody>
          {jobs.map(([name, priority], i) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{priority}</td>
              <td className={i === 1 && index > 0 ? styles.failed : undefined}>{step.status[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p aria-live="polite">{step.note}</p>
      <button className="btn" onClick={() => setIndex((index + 1) % steps.length)}>{step.action}</button>
    </section>
  );
}
