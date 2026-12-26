"use client";

import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

/** 0 to 9, five pixels wide and seven high. */
const DIGITS = [
  "01110 10001 10011 10101 11001 10001 01110",
  "00100 01100 00100 00100 00100 00100 01110",
  "01110 10001 00001 00110 01000 10000 11111",
  "11111 00010 00100 00010 00001 10001 01110",
  "00010 00110 01010 10010 11111 00010 00010",
  "11111 10000 11110 00001 00001 10001 01110",
  "00110 01000 10000 11110 10001 10001 01110",
  "11111 00001 00010 00100 01000 01000 01000",
  "01110 10001 10001 01110 10001 10001 01110",
  "01110 10001 10001 01111 00001 00010 01100",
].map((rows) =>
  rows
    .split(" ")
    .flatMap((row, y) => [...row].map((on, x) => (on === "1" ? `M${x} ${y}h1v1h-1z` : "")))
    .join(""),
);

type Visits = { total: number; counted: boolean };

/** Counts this browser once a day and otherwise only reads the total. */
async function visit(): Promise<Visits | null> {
  const today = new Date().toDateString();
  let counted = false;
  try {
    counted = localStorage.getItem("hb-visit") !== today;
  } catch {} // storage is blocked: read only, or every page would count
  try {
    const res = await fetch("/api/visits", { method: counted ? "POST" : "GET" });
    const { total } = await res.json();
    if (!total) return null;
    if (counted) localStorage.setItem("hb-visit", today);
    return { total, counted };
  } catch {
    return null;
  }
}
/** Asked once per load, however many pages are opened after it. */
let asked: Promise<Visits | null> | undefined;

/** Total visits, on pixel digits. The visit just counted rolls in when the counter is first seen. Nothing shows without a number. */
export function VisitCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [visits, setVisits] = useState<Visits | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    let gone = false;
    (asked ??= visit()).then((result) => !gone && setVisits(result));
    return () => {
      gone = true;
    };
  }, []);

  useEffect(() => {
    if (!visits) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 1 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [visits]);

  if (!visits) return null;
  const { total, counted } = visits;
  const now = String(total).padStart(5, "0");
  const before = String(counted ? total - 1 : total).padStart(5, "0");

  return (
    <div ref={ref} className={s.visits} data-seen={seen || undefined}>
      {counted ? "You are visit no." : "Visits so far"}
      <span className={s.srOnly}> {total}</span>
      <span className={s.digits} aria-hidden="true">
        {[...now].map((digit, i) => (
          <span key={i}>
            <svg viewBox="0 0 5 18" shapeRendering="crispEdges" className={digit === before[i] ? undefined : s.rolls}>
              <path d={DIGITS[+before[i]]} />
              {digit !== before[i] && <path d={DIGITS[+digit]} transform="translate(0 11)" />}
            </svg>
          </span>
        ))}
      </span>
    </div>
  );
}
