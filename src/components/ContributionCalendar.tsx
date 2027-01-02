"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ContributionCalendar.module.css";

type Props = { start: number; counts: number[]; levels: string; profile: string; username: string };
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

export function ContributionCalendar({ profile, username, ...initial }: Props) {
  const section = useRef<HTMLElement>(null);
  const [{ start, counts, levels }, setCalendar] = useState(initial);
  const [status, setStatus] = useState("");
  useEffect(() => {
    let visible = false;
    let request: AbortController | undefined;
    let timer: number | undefined;

    async function refresh() {
      const controller = new AbortController();
      request = controller;
      try {
        const response = await fetch("/api/contributions", { signal: controller.signal });
        if (!response.ok) throw Error();
        const { start, counts, levels, checked } = await response.json();
        if (controller.signal.aborted) return;
        if (!Array.isArray(counts) || counts.length !== levels?.length || !Number.isFinite(checked)) throw Error();
        const time = new Date(checked).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        setCalendar({ start, counts, levels });
        setStatus(`Checked ${time}`);
      } catch {
        if (!controller.signal.aborted) setStatus("Showing saved activity");
      } finally {
        if (!controller.signal.aborted) timer = window.setTimeout(refresh, 60000);
      }
    }

    function stop() {
      request?.abort();
      window.clearTimeout(timer);
    }
    function sync() {
      stop();
      if (visible && !document.hidden) void refresh();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const [selection, select] = useState<number | null>(null);
  const [recent, setRecent] = useState(false);
  useEffect(() => { ScrollTrigger.refresh(); }, [recent]);
  const graph = useRef<HTMLDivElement>(null);
  const firstWeek = recent ? Math.ceil(counts.length / 7) - 13 : 0;
  const min = firstWeek * 7;
  const setSelected = (index: number | null) => select(index === null ? null : start + index * 86400000);
  const last = counts.length - 1;
  const index = selection === null ? -1 : (selection - start) / 86400000;
  const selected = index >= min && index <= last ? index : null;
  const day = selected ?? last;
  const date = (i: number) => new Date(start + i * 86400000);
  const description = `${dateFormat.format(date(day))}, ${counts[day]} contribution${counts[day] === 1 ? "" : "s"}`;
  const visibleCounts = counts.slice(min);
  const peak = min + visibleCounts.indexOf(Math.max(...visibleCounts));
  const total = visibleCounts.reduce((sum, count) => sum + count, 0);
  const steps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

  return (
    <section ref={section} className="sec" id="github" data-head="GitHub" aria-labelledby="github-title">
      <header className={styles.heading}>
        <h2 id="github-title"><em>{total.toLocaleString("en-US")}</em> GitHub contributions</h2>
        <a href={profile} target="_blank" rel="noopener">@{username}</a>
      </header>
      <div className={styles.tools}>
        <div role="group" aria-label="Contribution range">
          {[false, true].map(short => <button key={String(short)} aria-pressed={recent === short}
            onClick={() => { setRecent(short); setSelected(null); }}>{short ? "13 weeks" : "Year"}</button>)}
        </div>
        <button onClick={() => { graph.current?.focus({ preventScroll: true }); setSelected(peak); }}>Peak day</button>
        <small>{status}</small>
      </div>
      <div ref={graph} className={styles.graph} data-recent={recent} role="slider" tabIndex={0} aria-label="Contributions by date"
        aria-valuemin={min} aria-valuemax={last} aria-valuenow={day} aria-valuetext={description}
        onFocus={() => setSelected(day)}
        onBlur={() => setSelected(null)}
        onKeyDown={event => {
          const key = event.key;
          if (!Object.hasOwn(steps, key) && key !== "Home" && key !== "End") return;
          event.preventDefault();
          setSelected(key === "Home" ? min : key === "End" ? last : Math.max(min, Math.min(last, day + steps[key])));
        }}
        onPointerOver={event => {
          const index = (event.target as HTMLElement).dataset.index;
          if (index !== undefined) setSelected(Number(index));
        }}
        onPointerLeave={event => {
          if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-visible")) setSelected(null);
        }}
      >
        {Array.from({ length: Math.ceil(visibleCounts.length / 7) }, (_, column) => {
          const week = column + firstWeek;
          const first = week * 7;
          const sunday = date(first);
          return (
            <div className={styles.week} key={week} data-week="" aria-hidden="true">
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
        <span>{selected === null ? `${dateFormat.format(date(min))} – ${dateFormat.format(date(last))}` : description}</span>
        <span>Includes automated commits</span>
      </div>
    </section>
  );
}
