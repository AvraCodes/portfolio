"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
const subscribe = (tick: () => void) => {
  const timer = setInterval(tick, 15_000);
  return () => clearInterval(timer);
};

export function Clock() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "--:--");
  return <p>KOL {time}</p>;
}
