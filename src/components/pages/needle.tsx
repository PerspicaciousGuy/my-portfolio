"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import s from "./needle.module.css";

/**
 * "Thread the needle": the thread from the 404 page, flown through the eyes of
 * Lora's letters. Hold to rise, let go to fall. Drawn on a canvas in units of a
 * 420-high stage; the loop runs only during a game and while the thread falls.
 */

// The eye of each letter in the font's own units (1000 to the em): how tall it
// is, and where its middle sits from the letter's left and from the baseline.
const EYES = {
  o: [427, 256, 250],
  a: [382, 225, 251],
  b: [387, 278, 247],
  d: [383, 229, 250],
  g: [383, 228, 251],
  p: [380, 338, 251],
  q: [383, 231, 251],
  O: [632, 393, 350],
  D: [604, 324, 352],
  Q: [629, 393, 350],
  "0": [633, 307, 350],
  "6": [350, 275, 208],
  "9": [349, 286, 492],
} as const;
const LETTERS = Object.keys(EYES) as (keyof typeof EYES)[];

const HEIGHT = 420;
const EDGE = 12;
const SPACING = 300;
const LIFT = 1150;
const TOP_SPEED = 330;
const BEST = "hb-thread-best";

type Letter = { char: keyof typeof EYES; x: number; y: number; gap: number; done?: boolean };
type Phase = "ready" | "playing" | "over";

function readBest() {
  try {
    return Number(localStorage.getItem(BEST)) || 0;
  } catch {
    return 0;
  }
}
const onBest = (changed: () => void) => {
  window.addEventListener(BEST, changed);
  return () => window.removeEventListener(BEST, changed);
};

export function Needle() {
  const stage = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const best = useSyncExternalStore(onBest, readBest, () => 0);

  useEffect(() => {
    const button = stage.current!;
    const canvas = button.querySelector("canvas")!;
    const pen = canvas.getContext("2d")!;
    const listening = new AbortController();
    const on = { signal: listening.signal };

    let now: Phase = "ready";
    let width = 0;
    let scale = 1;
    let colors = { ink: "", blue: "" };
    let family = "serif";

    let letters: Letter[] = [];
    let trail: { x: number; y: number }[] = [];
    let flown = 0;
    let y = 0;
    let speed = 0;
    let held = false;
    let flying = false;
    let threaded = 0;
    let pulse = 1;
    let fallen = 0;
    let armed = false;
    let endedAt = 0;
    let frame = 0;
    let last = 0;

    const head = () => Math.min(190, width * 0.26);

    /** The next letter: smaller eyes as the score grows, never further up or down than the thread can fly. */
    const addLetter = () => {
      const before = letters.at(-1);
      const gap = Math.max(94, 152 - letters.length * 2);
      const reach = 170;
      const [low, high] = [36 + gap / 2, HEIGHT - 36 - gap / 2];
      const from = before?.y ?? HEIGHT / 2;
      const [top, bottom] = [Math.max(low, from - reach), Math.min(high, from + reach)];
      letters.push({
        char: LETTERS[Math.floor(Math.random() * LETTERS.length)],
        x: before ? before.x + SPACING : head() + 430,
        y: top + Math.random() * (bottom - top),
        gap,
      });
    };

    const line = (shift: number) => {
      pen.beginPath();
      trail.forEach((p, i) => pen.lineTo(p.x - shift, p.y + (fallen && fallen ** 2 * 900 * (i / trail.length) ** 3)));
      pen.stroke();
    };

    const draw = () => {
      const shift = flown;
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      pen.clearRect(0, 0, width, HEIGHT);
      pen.lineWidth = 5;
      pen.lineCap = pen.lineJoin = "round";
      pen.strokeStyle = colors.blue;
      line(shift);

      const seen = letters.filter((l) => l.x - shift > -300 && l.x - shift < width + 300);
      pen.fillStyle = colors.ink;
      for (const { char, x, y, gap } of seen) {
        const [open, eyeX, eyeY] = EYES[char];
        const size = gap / open;
        pen.font = `italic 500 ${size * 1000}px ${family}`;
        pen.fillText(char, x - shift - eyeX * size, y + eyeY * size);
      }
      // The thread again, over the right half of each letter: in behind, out in front.
      for (const { x, gap } of seen) {
        pen.save();
        pen.beginPath();
        pen.rect(x - shift, 0, gap * 1.1, HEIGHT);
        pen.clip();
        line(shift);
        pen.restore();
      }

      const tip = trail.at(-1);
      if (!tip) return;
      const [tipX, tipY] = [tip.x - shift, tip.y + fallen ** 2 * 900];
      pen.fillStyle = colors.blue;
      if (pulse < 1) {
        pen.globalAlpha = (1 - pulse) * 0.35;
        pen.beginPath();
        pen.arc(tipX, tipY, 10 + pulse * 38, 0, 7);
        pen.fill();
        pen.globalAlpha = 1;
      }
      pen.beginPath();
      pen.arc(tipX, tipY, 10, 0, 7);
      pen.fill();
    };

    /** Before a game: "good", already threaded. */
    const pose = () => {
      const gap = Math.min(136, width * 0.185);
      const at = [0.15, 0.385, 0.61, 0.835].map((k) => k * width);
      const heights = [190, 150, 205, 160];
      letters = at.map((x, i) => ({ char: (["g", "o", "o", "d"] as const)[i], x, y: heights[i], gap }));
      const stops = [[-60, 260], ...letters.map((l) => [l.x, l.y]), [width - 20, 270]];
      trail = [];
      for (let i = 1; i < stops.length; i++) {
        const [[x0, y0], [x1, y1]] = [stops[i - 1], stops[i]];
        for (let k = i === 1 ? 0 : 1; k <= 24; k++) trail.push({ x: x0 + ((x1 - x0) * k) / 24, y: y0 + ((y1 - y0) * (1 - Math.cos((Math.PI * k) / 24))) / 2 });
      }
      flown = 0;
    };

    const to = (next: Phase) => {
      now = next;
      setPhase(next);
    };

    const end = () => {
      to("over");
      endedAt = performance.now();
      held = false;
      if (threaded > readBest()) {
        try {
          localStorage.setItem(BEST, String(threaded));
        } catch {}
        window.dispatchEvent(new Event(BEST));
      }
    };

    const step = (dt: number) => {
      if (flying) speed = Math.max(-TOP_SPEED, Math.min(TOP_SPEED, speed + (held ? -LIFT : LIFT) * dt));
      y += speed * dt;
      if (y < EDGE || y > HEIGHT - EDGE) {
        y = Math.max(EDGE, Math.min(HEIGHT - EDGE, y));
        speed = 0;
      }
      flown += Math.min(330, 205 + threaded * 4) * dt;
      const x = flown + head();
      trail.push({ x, y });
      while (trail[0].x < flown - 40) trail.shift();
      pulse = Math.min(1, pulse + dt * 2.2);

      const next = letters.find((l) => !l.done);
      if (next && x >= next.x) {
        next.done = true;
        if (Math.abs(y - next.y) > next.gap / 2) return end();
        pulse = 0;
        setScore(++threaded);
      }
      while (letters.at(-1)!.x < flown + width + SPACING) addLetter();
    };

    const tick = (time: number) => {
      let left = Math.min(0.05, (time - last) / 1000);
      last = time;
      for (; left > 0 && now === "playing"; left -= 1 / 120) step(Math.min(left, 1 / 120));
      if (now === "over") fallen = Math.min(1, fallen + 0.022);
      draw();
      frame = now === "playing" || fallen < 1 ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      cancelAnimationFrame(frame);
      letters = [];
      flown = speed = threaded = fallen = 0;
      y = HEIGHT / 2;
      pulse = 1;
      held = flying = false;
      trail = [
        { x: -60, y },
        { x: head(), y },
      ];
      addLetter();
      setScore(0);
      to("playing");
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const press = () => {
      if (now === "playing") held = flying = true;
      // A finger still down from the last game must not start the next one.
      else armed = performance.now() - endedAt > 450;
    };
    const release = () => {
      held = false;
    };
    const go = () => {
      if (now !== "playing" && armed) start();
      armed = false;
    };

    button.addEventListener("pointerdown", (event) => event.button === 0 && press(), on);
    window.addEventListener("pointerup", release, on);
    window.addEventListener("pointercancel", release, on);
    window.addEventListener("blur", release, on);
    // Starting on click, not on touch, leaves the page scrollable from the stage.
    button.addEventListener(
      "click",
      (event) => {
        if (event.detail === 0) press();
        go();
        if (event.detail === 0) release();
      },
      on,
    );
    button.addEventListener("contextmenu", (event) => event.preventDefault(), on);
    const isKey = (event: KeyboardEvent) => [" ", "ArrowUp", "Enter"].includes(event.key);
    button.addEventListener(
      "keydown",
      (event) => {
        if (!isKey(event)) return;
        event.preventDefault();
        if (event.repeat) return;
        press();
        go();
      },
      on,
    );
    button.addEventListener(
      "keyup",
      (event) => {
        if (!isKey(event)) return;
        event.preventDefault();
        release();
      },
      on,
    );

    const paint = () => {
      const style = getComputedStyle(canvas);
      colors = { ink: style.getPropertyValue("--fg"), blue: style.getPropertyValue("--blue") };
      family = style.fontFamily;
      if (!frame) draw();
    };
    const resized = new ResizeObserver(() => {
      const box = canvas.getBoundingClientRect();
      scale = (box.height / HEIGHT) * Math.min(2, devicePixelRatio);
      canvas.width = box.width * Math.min(2, devicePixelRatio);
      canvas.height = box.height * Math.min(2, devicePixelRatio);
      width = canvas.width / scale;
      if (now === "ready") pose();
      paint();
    });
    resized.observe(canvas);
    const themed = new MutationObserver(paint);
    themed.observe(document.documentElement, { attributeFilter: ["class"] });
    // Rejects when the local fallback font is missing, though Lora itself has loaded.
    const loaded = () => listening.signal.aborted || paint();
    document.fonts.load(`italic 500 100px ${getComputedStyle(canvas).fontFamily}`, "good").then(loaded, loaded);

    return () => {
      listening.abort();
      resized.disconnect();
      themed.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const count = `${score} ${score === 1 ? "letter" : "letters"}`;
  const record = score > 0 && score === best;

  return (
    <div className={s.game}>
      <button ref={stage} type="button" className={s.stage} data-phase={phase} aria-label={phase === "playing" ? "Hold to rise, let go to fall" : phase === "over" ? "Play again" : "Play Thread the needle"}>
        <canvas aria-hidden="true" />
        {phase === "playing" && <span className={s.score}>{score}</span>}
        {phase === "over" && (
          <span className={s.result}>
            <strong>{count}</strong>
            <span>{record ? "Your best so far" : "The thread snagged"}</span>
          </span>
        )}
        {phase !== "playing" && <span className={s.play}>{phase === "over" ? "Play again" : "Play"}</span>}
      </button>
      <p className={s.bar}>
        <span>Hold to rise, let go to fall. Mouse, touch or Space.</span>
        <span>Best {best}</span>
      </p>
      <p role="status" className={s.status}>
        {phase === "over" && `Game over. ${count} threaded. Best ${best}.`}
      </p>
    </div>
  );
}
