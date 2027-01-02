"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

export function KolkataTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    let timer: number;
    function tick() {
      const now = new Date();
      setTime(clock.format(now));
      timer = window.setTimeout(tick, 60000 - (now.getTime() % 60000));
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <p className="corr__clock" data-night={time && (time < "06:00" || time >= "18:00")}>
      Kolkata, India {time && <time dateTime={time}>{time}</time>}
    </p>
  );
}
