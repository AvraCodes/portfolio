import Link from "next/link";
import { useState } from "react";
import { ProjectPrint } from "./ProjectPrint";
import { useSwipe } from "./useSwipe";
import styles from "./PrintRoom.module.css";

export type PrintItem = { title: string; slug: string; kind: string };

export function PrintRoom({ items }: { items: PrintItem[] }) {
  const [index, setIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const move = (step: number) => setIndex(i => (i + step + items.length) % items.length);
  const swipe = useSwipe(move);
  const item = items[index];

  return (
    <section className={styles.room} aria-label="Project prints" data-reverse={reverse}
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={styles.toolbar}>
        <span>Plate {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button aria-pressed={reverse} onClick={() => setReverse(value => !value)}>Reverse ink</button>
      </div>
      <div data-exhibit="" className={styles.art} {...swipe}>
        <ProjectPrint key={item.slug} slug={item.slug} miniature />
      </div>
      <div className={styles.caption}>
        <div aria-live="polite" aria-atomic="true">
          <Link href={`/work/${item.slug}`} transitionTypes={["nav-forward"]}>{item.title} ↗</Link>
          <p>{item.kind}</p>
        </div>
        <div className={styles.controls}>
          <button aria-label="Previous print" onClick={() => move(-1)}>←</button>
          <button aria-label="Next print" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
