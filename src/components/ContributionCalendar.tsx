"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ContributionCalendar.module.css";

type Props = { start: number; counts: number[]; levels: string; profile: string; username: string };
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

function Smirk() {
  return (
    <svg className={styles.smirk} viewBox="0 0 48 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M8 11h9M30 6q5-4 10 0M35 12v1" />
      <path pathLength="1" d="M11 23Q28 29 39 18" />
    </svg>
  );
}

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
  const [weekly, setWeekly] = useState(false);
  const [grass, setGrass] = useState(false);
  const [worst, setWorst] = useState<"hidden" | "shown" | "seen">("hidden");
  useEffect(() => { ScrollTrigger.refresh(); }, [recent, weekly]);
  const firstWeek = recent ? Math.ceil(counts.length / 7) - 13 : 0;
  const min = firstWeek * 7;
  const setSelected = (index: number | null) => select(index === null ? null : start + index * 86400000);
  const last = counts.length - 1;
  const index = selection === null ? -1 : (selection - start) / 86400000;
  const selected = index >= min && index <= last ? index : null;
  const date = (i: number) => new Date(start + i * 86400000);
  const visibleCounts = counts.slice(min);
  const weeks = Array.from({ length: Math.ceil(visibleCounts.length / 7) }, (_, i) =>
    visibleCounts.slice(i * 7, i * 7 + 7).reduce((sum, value) => sum + value, 0));
  const series = weekly ? weeks : visibleCounts;
  const stride = weekly ? 7 : 1;
  const position = Math.floor(((selected ?? last) - min) / stride);
  const day = min + position * stride;
  const formatDate = (i: number) => dateFormat.format(date(i));
  const period = weekly ? `${formatDate(day)} – ${formatDate(Math.min(day + 6, last))}` : formatDate(day);
  const description = `${period}, ${series[position]} contribution${series[position] === 1 ? "" : "s"}`;
  const maximum = Math.max(...series);
  const peak = min + series.indexOf(maximum) * stride;
  const remark = selected === null ? ""
    : series[position] === 0 ? "I was outside. Allegedly."
    : series[position] === maximum && worst !== "shown" ? "Please check on me." : "";
  const total = weeks.reduce((sum, count) => sum + count, 0);
  const horizontal = weekly ? 1 : 7;
  const steps: Record<string, number> = { ArrowLeft: -horizontal, ArrowRight: horizontal, ArrowUp: -1, ArrowDown: 1 };

  return (
    <section ref={section} className="sec" id="github" data-head="GitHub" aria-labelledby="github-title">
      <header className={styles.heading}>
        <h2 id="github-title"><em>{total.toLocaleString("en-US")}</em> GitHub contributions</h2>
        <a href={profile} target="_blank" rel="noopener">@{username}</a>
      </header>
      <p className={styles.confession} aria-live="polite">
        {grass ? "Much better. Nobody committed anything. " : "I’m not proud of this number. I need to "}
        <button type="button" className="linkbtn" onClick={() => setGrass(!grass)}>{grass ? "Back to work" : "touch some grass"}</button>.
      </p>
      <p className={styles.confession} aria-live="polite">
        {worst === "shown" && `${maximum} in one ${weekly ? "week" : "day"}. Please check on me. `}
        {worst === "seen" && "Thanks. I’m fine. Probably. "}
        <button type="button" className="linkbtn" aria-label={worst === "seen" ? "Show it again" : undefined}
          onClick={() => {
            setSelected(worst === "shown" ? null : peak);
            setWorst(worst === "shown" ? "seen" : "shown");
          }}>
          {worst === "seen" ? <Smirk /> : worst === "shown" ? "Saw it" : `See my worst ${weekly ? "week" : "day"}`}
        </button>
      </p>
      <div className={styles.tools}>
        <div role="group" aria-label="Contribution range">
          {[false, true].map(short => <button key={String(short)} aria-pressed={recent === short}
            onClick={() => { setRecent(short); setSelected(null); setWorst("hidden"); }}>{short ? "13 weeks" : "Year"}</button>)}
        </div>
        <button aria-pressed={weekly} onClick={() => { setWeekly(!weekly); setSelected(null); setWorst("hidden"); }}>Weekly</button>
        <small>{status}</small>
      </div>
      <div className={styles.graph} data-recent={recent} data-weekly={weekly} data-grass={grass} role="slider" tabIndex={0} aria-label={weekly ? "Contributions by week" : "Contributions by date"}
        aria-valuemin={0} aria-valuemax={series.length - 1} aria-valuenow={position} aria-valuetext={description}
        onFocus={() => setSelected(day)}
        onBlur={() => setSelected(null)}
        onKeyDown={event => {
          const key = event.key;
          if (!Object.hasOwn(steps, key) && key !== "Home" && key !== "End") return;
          event.preventDefault();
          const next = key === "Home" ? 0 : key === "End" ? series.length - 1 : position + steps[key];
          setSelected(min + stride * Math.max(0, Math.min(series.length - 1, next)));
        }}
        onPointerOver={event => {
          const index = (event.target as HTMLElement).dataset.index;
          if (index !== undefined) setSelected(Number(index));
        }}
        onPointerLeave={event => {
          if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-visible")) setSelected(null);
        }}
      >
        {weeks.map((sum, column) => {
          const week = column + firstWeek;
          const first = week * 7;
          const sunday = date(first);
          return (
            <div className={styles.week} key={week} data-week="" aria-hidden="true" style={{ "--i": column } as React.CSSProperties}>
              <span>{sunday.getUTCDate() <= 7 && week < 51 ? monthFormat.format(sunday) : ""}</span>
              {weekly ? (
                <div className={styles.bar} data-index={first} data-selected={(selected !== null && day === first) || undefined}>
                  <b style={{ height: (sum / (maximum || 1)) * 100 + "%" }} />
                </div>
              ) : counts.slice(first, first + 7).map((_, offset) => (
                <i key={offset} data-index={first + offset} data-level={levels[first + offset]}
                  data-selected={selected === first + offset || undefined} />
              ))}
            </div>
          );
        })}
      </div>
      <div className={styles.caption}>
        <span>{selected === null ? `${dateFormat.format(date(min))} – ${dateFormat.format(date(last))}` : description}</span>
        <em>{remark}</em>
      </div>
    </section>
  );
}
