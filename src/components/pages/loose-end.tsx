"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import art from "./art.module.css";
import s from "./loose-end.module.css";

/**
 * The 404 page. A broken link is a loose one: a thread weaves through the
 * digits and hangs free, and the visitor plugs its end into a page that exists.
 * The sockets are ordinary links, so without scripts, with a keyboard or with
 * reduced motion the page works the same and the thread just hangs there.
 */

const PAGES = [
  { href: "/", label: "Home", note: "Who I am" },
  { href: "/#work", label: "Projects", note: "What I've built" },
  { href: "/blog", label: "Blog", note: "What it cost" },
  { href: "/resume", label: "Résumé", note: "One page, prints" },
];

// "404" in Lora Medium Italic, as outlines so the thread can pass behind them.
const FOUR = "M124.4 350 125.3 330.6Q138.5 329.8 146.7 325.6Q154.8 321.4 159 310.8Q163.2 300.3 164 280.9L164.9 266.8H36.9L38.2 238.7L201 35H219.9L210.7 236.9L254.2 237.4L252.9 266.8H209.4L208 299Q207.6 307.3 206.9 314.6Q206.3 321.8 204.1 328L238.4 326.7L237.1 350ZM166.2 236.5 173.3 108.4H172.4L70.3 235.2Z";
const ZERO = "M399.4 35Q431.1 35 451.8 49.5Q472.5 64 484.6 87.8Q496.7 111.5 500.9 139.7Q505 167.8 503.7 195.6Q502.4 222.8 494.7 251.4Q487 280 472.5 304Q458 328 436 342.5Q414 357 383.6 357Q350.6 357 329.3 342.5Q307.9 328 296.3 304.2Q284.6 280.5 280.6 252.3Q276.7 224.2 278 196.4Q279.3 168.7 287.2 140.3Q295.2 112 309.9 88Q324.6 64 347.1 49.5Q369.5 35 399.4 35ZM399.4 56.1Q381.4 56.1 368.6 67.3Q355.9 78.5 347.3 97.4Q338.7 116.4 334.1 139.9Q329.5 163.4 328.2 188.1Q327.3 206.6 327.9 226.8Q328.6 247 331.7 266.4Q334.8 285.8 341.4 301.4Q348 317 359 326.2Q370 335.5 386.2 335.5Q404.3 335.5 416.4 324.3Q428.5 313 436.2 294.1Q443.9 275.2 448.1 251.9Q452.2 228.6 453.6 204.4Q454.9 177.5 453.6 151.3Q452.2 125.2 446.5 103.6Q440.8 82 429.4 69.1Q417.9 56.1 399.4 56.1Z";
const FOUR_AGAIN = "M597.4 350 598.3 330.6Q611.5 329.8 619.7 325.6Q627.8 321.4 632 310.8Q636.2 300.3 637 280.9L637.9 266.8H509.9L511.2 238.7L674 35H692.9L683.7 236.9L727.2 237.4L725.9 266.8H682.4L681 299Q680.6 307.3 679.9 314.6Q679.3 321.8 677.1 328L711.4 326.7L710.1 350ZM639.2 236.5 646.3 108.4H645.4L543.3 235.2Z";
const THREAD = "M-60 92C60 60 96 250 214 262S330 96 392 150S420 330 500 312S600 90 668 150S716 204 716 236";
const TAIL = "M716 236C722 300 700 350 706 436";

const NODES = 18;
const REACH = 48;
type Point = { x: number; y: number; px: number; py: number };

export function LooseEnd() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = root.current!;
    const tail = stage.querySelector<SVGPathElement>("[data-tail]")!;
    const rope = stage.querySelector<SVGPathElement>("[data-rope]")!;
    const end = stage.querySelector<SVGGElement>("[data-end]")!;
    const links = [...stage.querySelectorAll<HTMLAnchorElement>("[data-socket]")];
    const listening = new AbortController();
    const on = { signal: listening.signal };

    let points: Point[] = [];
    let rest = 0;
    let slack = 0;
    let target: { x: number; y: number } | null = null;
    let plugged: HTMLAnchorElement | null = null;
    let dragging = false;
    let frame = 0;
    let last = 0;
    let calm = 0;

    /** A point on the drawn tail, in pixels from the stage's corner. */
    const onStage = (length: number) => {
      const p = tail.getPointAtLength(length).matrixTransform(tail.getScreenCTM()!);
      const box = stage.getBoundingClientRect();
      return { x: p.x - box.x, y: p.y - box.y };
    };
    const centre = (link: Element) => {
      const ring = link.querySelector("[data-ring]")!.getBoundingClientRect();
      const box = stage.getBoundingClientRect();
      return { x: ring.x + ring.width / 2 - box.x, y: ring.y + ring.height / 2 - box.y };
    };

    const step = () => {
      const tip = points[NODES - 1];
      for (const p of points.slice(1)) {
        const vx = (p.x - p.px) * 0.985;
        const vy = (p.y - p.py) * 0.985;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + 0.5;
      }
      if (target) {
        tip.x = tip.px + (target.x - tip.px) * 0.2;
        tip.y = tip.py + (target.y - tip.py) * 0.2;
      }
      // The thread pays out when it is pulled further than it hangs, and winds back in after.
      const needed = target ? (Math.hypot(target.x - points[0].x, target.y - points[0].y) * 1.06) / (NODES - 1) : 0;
      slack += (Math.max(rest, needed) - slack) * 0.12;
      for (let pass = 0; pass < 24; pass++) {
        for (let i = 1; i < NODES; i++) {
          const a = points[i - 1];
          const b = points[i];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const length = Math.hypot(dx, dy) || 1;
          const pull = (length - slack) / length;
          const heldA = i === 1;
          const heldB = i === NODES - 1 && target !== null;
          const share = heldA || heldB ? 1 : 0.5;
          if (!heldA) {
            a.x += dx * pull * share;
            a.y += dy * pull * share;
          }
          if (!heldB) {
            b.x -= dx * pull * share;
            b.y -= dy * pull * share;
          }
        }
      }
    };

    const draw = () => {
      let d = `M${points[0].x} ${points[0].y}`;
      for (let i = 1; i < NODES - 1; i++) {
        const [a, b] = [points[i], points[i + 1]];
        d += `Q${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;
      }
      const tip = points[NODES - 1];
      rope.setAttribute("d", `${d}L${tip.x} ${tip.y}`);
      end.setAttribute("transform", `translate(${tip.x} ${tip.y})`);
    };

    const tick = (now: number) => {
      // Two steps at most, so a slow frame slows the thread instead of flinging it.
      for (let steps = Math.min(2, Math.round((now - last) / 16.7) || 1); steps; steps--) step();
      last = now;
      draw();
      const moving = dragging || points.some((p) => Math.abs(p.x - p.px) + Math.abs(p.y - p.py) > 0.04) || Math.abs(slack - rest) > 0.05;
      // Every swing is still for a moment at its top, so stop only after a second of calm.
      calm = moving ? 0 : calm + 1;
      frame = calm < 60 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      calm = 0;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    /** Swaps the drawn tail for the live one, in the same place. */
    const begin = () => {
      if (points.length) return;
      const total = tail.getTotalLength();
      points = Array.from({ length: NODES }, (_, i) => {
        const p = onStage((total * i) / (NODES - 1));
        return { ...p, px: p.x, py: p.y };
      });
      rest = slack = Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
      stage.dataset.live = "";
      draw();
      wake();
    };

    const plug = (link: HTMLAnchorElement | null) => {
      if (plugged && plugged !== link) delete plugged.dataset.on;
      plugged = link;
      if (link) link.dataset.on = "";
    };
    const goTo = (link: HTMLAnchorElement | null) => {
      begin();
      plug(link);
      target = link && centre(link);
      wake();
    };

    links.forEach((link) => {
      link.addEventListener("pointerenter", () => dragging || goTo(link), on);
      link.addEventListener("pointerleave", () => dragging || goTo(null), on);
      link.addEventListener("focus", () => dragging || goTo(link), on);
      link.addEventListener("blur", () => dragging || goTo(null), on);
    });

    const follow = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      const at = { x: event.clientX - box.x, y: event.clientY - box.y };
      const near = links.find((link) => {
        const c = centre(link);
        return Math.hypot(c.x - at.x, c.y - at.y) < REACH;
      });
      plug(near ?? null);
      target = near ? centre(near) : at;
      wake();
    };
    const drop = (go: boolean) => {
      if (!dragging) return;
      dragging = false;
      const link = plugged;
      if (go && link) link.click();
      else goTo(null);
    };
    end.addEventListener(
      "pointerdown",
      (event) => {
        event.preventDefault();
        end.setPointerCapture(event.pointerId);
        dragging = true;
        follow(event);
      },
      on,
    );
    end.addEventListener("pointermove", (event) => dragging && follow(event), on);
    end.addEventListener("pointerup", () => drop(true), on);
    end.addEventListener("pointercancel", () => drop(false), on);

    // A new width moves the digits, so hang the thread again from where they are now.
    let width = stage.offsetWidth;
    const resized = new ResizeObserver(() => {
      if (stage.offsetWidth === width) return;
      width = stage.offsetWidth;
      if (!points.length) return;
      points = [];
      target = null;
      plug(null);
      begin();
    });
    resized.observe(stage);

    // Live once the drawing has finished (see `draw` in home/motion.tsx).
    const timer = window.setTimeout(() => {
      begin();
      points.forEach((p, i) => (p.px = p.x + i * 0.12));
    }, 2000);

    return () => {
      listening.abort();
      resized.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      delete stage.dataset.live;
    };
  }, []);

  return (
    <div ref={root} className={s.stage}>
      <svg viewBox="0 0 768 370" aria-hidden="true" data-art className={`${art.art} ${s.digits}`}>
        <mask id="weave" maskUnits="userSpaceOnUse" x="-60" y="0" width="900" height="370">
          <path fill="#fff" d="M-60 0H840V370H-60z" />
          <g fill="#000">
            <path d={FOUR} />
            <path d={ZERO} clipPath="inset(0 50% 0 0)" />
            <path d={FOUR_AGAIN} />
          </g>
        </mask>
        <path d={FOUR} />
        <path d={ZERO} />
        <path d={FOUR_AGAIN} />
        <g mask="url(#weave)">
          <path d={THREAD} pathLength={1} data-draw className={s.thread} />
        </g>
        <g data-tail-group>
          <path d={TAIL} pathLength={1} data-draw data-tail className={s.thread} />
          <circle cx={706} cy={436} r={12} data-pop className={s.dot} />
        </g>
      </svg>

      <div className={s.text}>
        <h1>This link came loose</h1>
        <p>There is no page at this address. Plug the end into one of these instead.</p>
      </div>

      <nav aria-label="Pages that exist">
        <ul className={s.sockets}>
          {PAGES.map((page) => (
            <li key={page.href}>
              <Link href={page.href} data-socket>
                <span className={s.ring} data-ring />
                <strong>{page.label}</strong>
                <span>{page.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <svg aria-hidden="true" className={s.live}>
        <path data-rope className={s.thread} />
        <g data-end className={s.end}>
          <circle r={26} fill="transparent" />
          <circle r={12} className={s.dot} />
        </g>
      </svg>
    </div>
  );
}
