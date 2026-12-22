"use client";

import { useState, type PointerEvent } from "react";
import type { Day } from "@/lib/github";
import s from "./home.module.css";

const level = (count: number) => (count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4);
const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const REACH = 2.5;

/** The last year of GitHub contributions, one square a day. Pointing at a day names it and sends a ripple through its neighbours. */
export function Commits({ days }: { days: Day[] }) {
  const [tip, setTip] = useState<{ x: number; y: number; day: Day } | null>(null);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  // The first week can start midweek.
  const skip = days.length ? new Date(days[0].date).getUTCDay() : 0;

  const point = (event: PointerEvent<HTMLDivElement>) => {
    const graph = event.currentTarget;
    const at = [...graph.children].indexOf(event.target as Element);
    if (at < 0) return;
    const square = (event.target as Element).getBoundingClientRect();
    const section = graph.closest("section")!.getBoundingClientRect();
    setTip({ x: square.x + square.width / 2 - section.x, y: square.y - section.y, day: days[at] });

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const place = (i: number) => [Math.floor((i + skip) / 7), (i + skip) % 7];
    const [week, weekday] = place(at);
    for (let i = Math.max(0, at - 21); i <= Math.min(days.length - 1, at + 21); i++) {
      const [w, d] = place(i);
      const far = Math.hypot(w - week, d - weekday);
      if (far > REACH) continue;
      graph.children[i].animate({ scale: [1, 1.5 - far * 0.17, 1] }, { duration: 380, delay: far * 55, easing: "ease-out" });
    }
  };

  return (
    <section aria-labelledby="commits" className={`${s.section} ${s.commits}`}>
      <h2 id="commits" className={s.h2} data-rise>
        A year in commits
      </h2>
      <p className={s.sub}>{total.toLocaleString("en-US")} contributions on GitHub in the last year.</p>
      <div className={s.graphScroll} onScroll={() => setTip(null)}>
        <div className={s.graph} data-graph role="img" aria-label={`GitHub contribution graph: ${total} contributions in the last year`} onPointerOver={point} onPointerLeave={() => setTip(null)}>
          {days.map((day, i) => (
            <i key={day.date} data-level={level(day.count)} style={i === 0 && skip ? { gridRowStart: skip + 1 } : undefined} />
          ))}
        </div>
      </div>
      {tip && (
        <p className={s.tip} style={{ left: `clamp(92px, ${tip.x}px, calc(100% - 92px))`, top: tip.y }} aria-hidden="true">
          <b>{tip.day.count === 1 ? "1 contribution" : `${tip.day.count || "No"} contributions`}</b>
          {DATE.format(new Date(tip.day.date))}
        </p>
      )}
    </section>
  );
}
