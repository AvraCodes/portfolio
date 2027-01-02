"use client";

import { useState } from "react";
import styles from "./ContributionCalendar.module.css";

type Props = { start: number; counts: number[]; levels: string; profile: string; username: string };
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

export function ContributionCalendar({ start, counts, levels, profile, username }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const last = counts.length - 1;
  const day = selected ?? last;
  const date = (i: number) => new Date(start + i * 86400000);
  const description = `${dateFormat.format(date(day))}, ${counts[day]} contribution${counts[day] === 1 ? "" : "s"}`;
  const total = counts.reduce((sum, count) => sum + count, 0);
  const steps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

  return (
    <section className="sec" id="github" data-head="GitHub" aria-labelledby="github-title">
      <header className={styles.heading}>
        <h2 id="github-title"><em>{total.toLocaleString("en-US")}</em> GitHub contributions</h2>
        <a href={profile} target="_blank" rel="noopener">@{username}</a>
      </header>
      <div className={styles.graph} role="slider" tabIndex={0} aria-label="Contributions by date"
        aria-valuemin={0} aria-valuemax={last} aria-valuenow={day} aria-valuetext={description}
        onFocus={() => setSelected(previous => previous ?? last)}
        onBlur={() => setSelected(null)}
        onKeyDown={event => {
          const key = event.key;
          if (!Object.hasOwn(steps, key) && key !== "Home" && key !== "End") return;
          event.preventDefault();
          setSelected(key === "Home" ? 0 : key === "End" ? last : Math.max(0, Math.min(last, day + steps[key])));
        }}
        onPointerOver={event => {
          const index = (event.target as HTMLElement).dataset.index;
          if (index !== undefined) setSelected(Number(index));
        }}
        onPointerLeave={event => {
          if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-visible")) setSelected(null);
        }}
      >
        {Array.from({ length: Math.ceil(counts.length / 7) }, (_, week) => {
          const first = week * 7;
          const sunday = date(first);
          return (
            <div className={styles.week} key={week} aria-hidden="true">
              <span>{sunday.getUTCDate() <= 7 && week < 51 ? monthFormat.format(sunday) : ""}</span>
              {counts.slice(first, first + 7).map((_, offset) => (
                <i key={offset} data-index={first + offset} data-level={levels[first + offset]}
                  data-selected={selected === first + offset || undefined} />
              ))}
            </div>
          );
        })}
      </div>
      <div className={styles.caption}>
        <span>{selected === null ? `${dateFormat.format(date(0))} – ${dateFormat.format(date(last))}` : description}</span>
        <span>Includes automated commits</span>
      </div>
    </section>
  );
}
