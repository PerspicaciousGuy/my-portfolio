"use client";

import { useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "./home.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger, Draggable, InertiaPlugin);

type Handler = (event: PointerEvent) => void;

/** Runs `setup` once when the element comes within `margin` of the screen, so that nothing far below costs time at load. */
function whenNear(element: Element, margin: string, setup: () => void) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setup();
    },
    { rootMargin: margin },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

const REDUCED = "(prefers-reduced-motion: reduce)";
const MOTION = "(prefers-reduced-motion: no-preference)";
const POINTER = `${MOTION} and (hover: hover) and (pointer: fine)`;

/** Set while a picture travels to the page it links to. The next page calls it once it is in place. */
let arrive: (() => void) | undefined;

/**
 * The site's GSAP effects. The pages themselves stay server-rendered; this
 * wraps them and finds its targets by data attribute. The CSS hides what will be
 * drawn in (underlines, divider lines) only when scripts run and motion is
 * allowed, so without either the page is complete and still.
 */
export function Motion({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const all = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector, root.current);
      const media = gsap.matchMedia();

      const page = root.current!;

      // A link with a picture carries it to the top of the page it opens. Done here and
      // not with React's ViewTransition, which measures the new page before it scrolls up.
      const arrived = arrive;
      arrive = undefined;
      const hero = arrived && page.querySelector<HTMLElement>("[data-hero]");
      if (hero) hero.style.viewTransitionName = "morph";
      arrived?.();
      const follow = (event: MouseEvent) => {
        const link = (event.target as Element).closest("a");
        const picture = link?.querySelector<HTMLElement>("[data-morph]");
        if (!link || !picture || link.origin !== location.origin || !document.startViewTransition) return;
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.matchMedia(REDUCED).matches) return;
        event.preventDefault();
        picture.style.viewTransitionName = "morph";
        const travel = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              arrive = resolve;
              // The page is frozen until this resolves, so a slow one appears without the effect.
              setTimeout(resolve, 1000);
              router.push(link.pathname);
            }),
        );
        travel.ready.catch(() => {});
        travel.finished.finally(() => {
          picture.style.viewTransitionName = "";
          document.querySelector<HTMLElement>("[data-hero]")?.style.removeProperty("view-transition-name");
        });
      };
      page.addEventListener("click", follow);

      // The menu underline follows the section being read. It works with
      // reduced motion too, only without the slide.
      const indicator = root.current?.querySelector<HTMLElement>("[data-indicator]");
      const links = all<HTMLAnchorElement>("[data-nav] a[href^='#']");
      let current: HTMLAnchorElement | undefined;

      const place = (link: HTMLAnchorElement | undefined, animate = true) => {
        if (!indicator) return;
        const appearing = !current;
        current?.removeAttribute("aria-current");
        current = link;
        link?.setAttribute("aria-current", "location");
        const duration = animate && !window.matchMedia(REDUCED).matches ? 0.35 : 0;
        if (!link) {
          gsap.to(indicator, { autoAlpha: 0, duration, overwrite: true });
          return;
        }
        const position = { x: link.offsetLeft, y: link.offsetTop + link.offsetHeight - 2, width: link.offsetWidth };
        if (appearing) gsap.set(indicator, position);
        gsap.to(indicator, { ...position, autoAlpha: 1, duration, ease: "power3.out", overwrite: true });
      };

      const sections = links.map((link) => {
        const section = root.current!.querySelector(link.hash)!;
        return ScrollTrigger.create({
          trigger: section,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) place(link);
            else if (current === link) place(undefined);
          },
        });
      });
      // The nav wraps at phone width, so measure again after a resize.
      const remeasure = () => place(links[sections.findIndex((t) => t.isActive)], false);
      ScrollTrigger.addEventListener("refresh", remeasure);

      // The chapter list beside an article marks the chapter being read.
      all<HTMLAnchorElement>("[data-toc] a").forEach((link) => {
        ScrollTrigger.create({
          trigger: root.current!.querySelector(link.hash),
          start: "top 35%",
          end: "bottom 35%",
          onToggle: (self) => (self.isActive ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current")),
        });
      });
      // The homepage's map: its thread reaches as far as the reader has. Measured on
      // each scroll, because opening the experience entry moves everything below it.
      all("[data-trail]").forEach((trail) => {
        const stops = [...trail.querySelectorAll("a")];
        const knots = trail.querySelectorAll("circle");
        const fill = trail.querySelector<SVGPathElement>("[data-fill]")!;
        const last = stops.length - 1;
        const update = () => {
          if (!trail.offsetParent) return;
          const left = document.documentElement.scrollHeight - innerHeight - scrollY;
          // The last parts are short, so the line being read moves up towards the end; else it would skip past them.
          const line = Math.min(innerHeight * 0.4, 160 + left * 0.4);
          const tops = stops.map((stop) => (page.querySelector(stop.hash) ?? page).getBoundingClientRect().top);
          const now = left < 4 ? last : Math.max(0, tops.findLastIndex((top) => top <= line));
          const part = now < last ? gsap.utils.clamp(0, 1, (line - tops[now]) / (tops[now + 1] - tops[now])) : 0;
          fill.style.strokeDashoffset = String(1.02 * (1 - (now + part) / last));
          stops.forEach((stop, i) => {
            if (i === now) stop.setAttribute("aria-current", "location");
            else stop.removeAttribute("aria-current");
            knots[i].toggleAttribute("data-now", i === now);
            knots[i].toggleAttribute("data-past", i < now);
          });
        };
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
      });
      all("[data-progress]").forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      });

      media.add(MOTION, (_, contextSafe) => {
        // Line art draws itself when it comes into view, and again on hover.
        // An observer, because filtering the blog list moves rows without a scroll.
        const draw = contextSafe!((art: Element) => {
          const lines = art.querySelectorAll("[data-draw]");
          const slow = art.hasAttribute("data-slow");
          // A signature carries the timing of its own strokes.
          const signed = art.hasAttribute("data-signed");
          gsap
            .timeline({ defaults: { overwrite: true } })
            .fromTo(
              lines,
              { "--d": 0 },
              signed
                ? { "--d": 1, duration: (_: number, line: SVGElement) => Number(line.dataset.for), ease: "sine.inOut", stagger: (_, line) => Number(line.dataset.at) }
                : { "--d": 1, duration: slow ? 2.6 : 1.1, ease: "power2.inOut", stagger: { amount: 0.7 } },
            )
            .fromTo(art.querySelectorAll("[data-pop]"), { "--p": 0 }, { "--p": 1, duration: 0.45, ease: "back.out(2.5)", stagger: { amount: slow ? 0.1 : 0.5 } }, slow ? 2.4 : 0.7);
        }) as (art: Element) => void;
        const drawOnce: IntersectionObserverCallback = (entries, observer) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            draw(entry.target);
          });
        const seen = new IntersectionObserver(drawOnce, { threshold: 0.3 });
        // A signature waits until it is well up the screen, so it is not missed.
        const reached = new IntersectionObserver(drawOnce, { threshold: 1, rootMargin: "0px 0px -22% 0px" });
        const drawings = all<SVGElement>("[data-art]");
        // One that just travelled here arrives drawn instead of starting over.
        const travelled = hero?.querySelector<SVGElement>("[data-art]");
        if (travelled) {
          gsap.set(travelled.querySelectorAll("[data-draw]"), { "--d": 1 });
          gsap.set(travelled.querySelectorAll("[data-pop]"), { "--p": 1 });
        }
        drawings.forEach((art) => art !== travelled && (art.hasAttribute("data-signed") ? reached : seen).observe(art));
        const replay = (event: Event) => {
          const art = (event.currentTarget as Element).querySelector("[data-art]");
          if (art && !gsap.isTweening(art.querySelectorAll("[data-draw]"))) draw(art);
        };
        const replays = all("[data-replay]");
        // Without hover, a tap does it, except on links, which leave the page.
        const cue = window.matchMedia("(hover: hover)").matches ? "pointerenter" : "click";
        replays.forEach((item) => (cue === "click" && item.matches("a") ? null : item.addEventListener(cue, replay)));

        const stops: (() => void)[] = [];
        // A <details> opens and closes smoothly. It stays open until it has finished closing.
        all<HTMLDetailsElement>("[data-fold]").forEach((fold) => {
          const summary = fold.querySelector("summary")!;
          const toggle = contextSafe!((event: Event) => {
            event.preventDefault();
            const opening = !fold.open || "folding" in fold.dataset;
            const from = fold.offsetHeight;
            gsap.killTweensOf(fold);
            gsap.set(fold, { clearProps: "height" });
            fold.open = opening;
            const to = fold.offsetHeight;
            fold.open = true;
            fold.toggleAttribute("data-folding", !opening);
            gsap.fromTo(
              fold,
              { height: from, overflow: "hidden" },
              {
                height: to,
                duration: 0.35,
                ease: "power2.inOut",
                onComplete: () => {
                  fold.open = opening;
                  delete fold.dataset.folding;
                  gsap.set(fold, { clearProps: "height,overflow" });
                  ScrollTrigger.refresh();
                },
              },
            );
          }) as (event: Event) => void;
          summary.addEventListener("click", toggle);
          stops.push(() => summary.removeEventListener("click", toggle));
        });

        // A marker runs over key sentences as they are reached.
        all("[data-key]").forEach((text) => {
          gsap.fromTo(text, { "--draw": 0 }, { "--draw": 1, duration: 0.9, ease: "power2.inOut", scrollTrigger: { trigger: text, start: "top 78%", once: true } });
        });

        // The case study screenshot lies back, then stands up as the page scrolls.
        all("[data-stage]").forEach((stage) => {
          gsap.fromTo(
            stage.querySelector("[data-screen]"),
            { rotateX: 22, scale: 0.86, y: 0 },
            { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: stage, start: "clamp(top 75%)", end: "clamp(top 12%)", scrub: 0.5 } },
          );
        });

        // A curtain slides off the equity curve in TraderLark's screenshot, so the line draws itself.
        all("[data-chart]").forEach((curtain) => {
          gsap.fromTo(
            curtain,
            { autoAlpha: 1, xPercent: 0 },
            { xPercent: 101, duration: 2, ease: "power1.inOut", scrollTrigger: { trigger: curtain, start: "top 80%", once: true }, onComplete: () => curtain.remove() },
          );
        });

        // FitTrack's phones fan out from behind the middle one.
        all("[data-phones]").forEach((phones) => {
          gsap.fromTo(phones, { "--fan": 0.25 }, { "--fan": 1, ease: "none", scrollTrigger: { trigger: phones, start: "top bottom", end: "center 60%", scrub: 0.5 } });
        });

        // Underlines draw themselves, and draw again on hover.
        const marks = all("[data-mark]");
        gsap.fromTo(marks, { "--draw": 0 }, { "--draw": 1, duration: 0.6, delay: 0.2, stagger: 0.18, ease: "power1.inOut" });
        const redraw = contextSafe!((event: PointerEvent) => {
          gsap.fromTo(event.currentTarget, { "--draw": 0 }, { "--draw": 1, duration: 0.5, ease: "power1.inOut", overwrite: true });
        }) as Handler;
        marks.forEach((mark) => mark.addEventListener("pointerenter", redraw));

        // Divider lines grow out from the diamond as they scroll into view.
        all("[data-band]").forEach((band) => {
          gsap.fromTo(band, { "--grow": 0 }, {
            "--grow": 1,
            ease: "none",
            scrollTrigger: { trigger: band, start: "top bottom", end: "clamp(top 70%)", scrub: 0.4 },
          });
        });

        // Commit squares fill in a week at a time, seven squares to a column. CSS does the
        // moving: preparing 371 tweens froze slower phones.
        const graph = root.current?.querySelector<HTMLElement>("[data-graph]");
        if (graph) {
          graph.dataset.graph = "wait";
          stops.push(
            whenNear(graph, "0px 0px -10% 0px", () => {
              [...graph.children].forEach((day, i) => ((day as HTMLElement).style.animationDelay = `${Math.floor(i / 7) * 20}ms`));
              graph.dataset.graph = "fill";
            }),
            () => (graph.dataset.graph = ""),
          );
        }

        // Section headings rise into place. Each is set up just before it is reached.
        const rise = contextSafe!((heading: Element) => {
          gsap.from(heading, { opacity: 0, y: 14, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 92%", once: true } });
        }) as (heading: Element) => void;
        all("[data-rise]").forEach((heading) => stops.push(whenNear(heading, "0px 0px 300px 0px", () => rise(heading))));

        return () => {
          seen.disconnect();
          reached.disconnect();
          stops.forEach((stop) => stop());
          replays.forEach((item) => item.removeEventListener(cue, replay));
          marks.forEach((mark) => mark.removeEventListener("pointerenter", redraw));
        };
      });

      // Skill tags can be dragged and thrown. On touch they only move sideways,
      // so that swiping up or down over them still scrolls the page.
      media.add({ fine: `${MOTION} and (pointer: fine)`, coarse: `${MOTION} and (pointer: coarse)` }, (context, contextSafe) => {
        const area = root.current!.querySelector<HTMLElement>("#skills");
        if (!area) return;
        const reset = area.querySelector<HTMLButtonElement>("[data-reset]")!;
        const tags = all("[data-skills] > li");
        let drags: Draggable[] = [];
        const makeDraggable = contextSafe!(() => {
          drags = Draggable.create(tags, {
            type: context.conditions!.coarse ? "x" : "x,y",
            bounds: area,
            inertia: true,
            edgeResistance: 0.75,
            cursor: "grab",
            activeCursor: "grabbing",
            onDragStart: () => {
              reset.hidden = false;
            },
          });
        }) as () => void;
        const stop = whenNear(area, "0px 0px 300px 0px", makeDraggable);

        const putBack = contextSafe!(() => {
          reset.hidden = true;
          gsap.to(tags, { x: 0, y: 0, duration: 0.6, ease: "back.out(1.2)", overwrite: true });
        }) as () => void;
        // A new width reflows the rows, so thrown offsets no longer mean anything.
        let width = window.innerWidth;
        const resized = () => {
          if (window.innerWidth === width) return;
          width = window.innerWidth;
          reset.hidden = true;
          gsap.set(tags, { x: 0, y: 0, overwrite: true });
        };
        reset.addEventListener("click", putBack);
        window.addEventListener("resize", resized);
        return () => {
          reset.removeEventListener("click", putBack);
          window.removeEventListener("resize", resized);
          reset.hidden = true;
          stop();
          drags.forEach((drag) => drag.kill());
          gsap.set(tags, { clearProps: "all" });
        };
      });

      // In the dark theme a soft light follows the cursor.
      media.add(POINTER, () => {
        const glow = root.current!.querySelector("[data-glow]");
        const to = { x: gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3" }), y: gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3" }) };
        let lit = false;
        const move = (event: PointerEvent) => {
          to.x(event.clientX, lit ? undefined : event.clientX);
          to.y(event.clientY, lit ? undefined : event.clientY);
          if (!lit) gsap.to(glow, { opacity: 1, duration: 0.5 });
          lit = true;
        };
        const leave = () => {
          lit = false;
          gsap.to(glow, { opacity: 0, duration: 0.5 });
        };
        window.addEventListener("pointermove", move);
        document.documentElement.addEventListener("pointerleave", leave);
        return () => {
          window.removeEventListener("pointermove", move);
          document.documentElement.removeEventListener("pointerleave", leave);
        };
      });

      // A card with scenes plays them while the cursor is on it, a new one every few seconds.
      media.add(POINTER, () => {
        const cleanups = all("[data-scenes]").map((frame) => {
          const card = frame.closest<HTMLElement>("[data-card]")!;
          const scenes = JSON.parse(frame.dataset.scenes!) as Record<"light" | "dark", string[]>;
          let timer: ReturnType<typeof setTimeout> | undefined;
          let turn = 0;
          const clear = () => {
            clearTimeout(timer);
            timer = undefined;
            frame.querySelectorAll(`.${s.scene}`).forEach((old) => {
              old.animate({ opacity: 0 }, 300).onfinish = () => old.remove();
            });
          };
          const play = () => {
            const list = scenes[document.documentElement.classList.contains("dark") ? "dark" : "light"];
            const scene = new Image();
            scene.alt = "";
            scene.className = s.scene;
            scene.src = list[turn++ % list.length];
            timer = setTimeout(play, 3200);
            const mine = timer;
            scene.onload = () => {
              if (timer !== mine) return;
              const before = [...frame.querySelectorAll(`.${s.scene}`)];
              frame.querySelector(`.${s.badges}`)!.before(scene);
              scene.animate({ opacity: [0, 1] }, 500).onfinish = () => before.forEach((old) => old.remove());
            };
          };
          card.addEventListener("pointerenter", play);
          card.addEventListener("pointerleave", clear);
          return () => {
            clear();
            card.removeEventListener("pointerenter", play);
            card.removeEventListener("pointerleave", clear);
          };
        });
        return () => cleanups.forEach((cleanup) => cleanup());
      });

      // Remarks beside the homepage slide in as they are reached, then their arrow is drawn.
      media.add(`${MOTION} and (min-width: 1280px)`, () => {
        all("[data-remark]").forEach((remark) => {
          gsap
            .timeline({ scrollTrigger: { trigger: remark, start: "top 75%" } })
            .from(remark, { autoAlpha: 0, x: 14, duration: 0.6, ease: "power3.out" })
            .from(remark.querySelector("path"), { strokeDashoffset: 1.1, duration: 0.7, ease: "power2.inOut" }, 0.25);
        });
      });

      // Project cards: the screenshot leans toward the cursor and a "View" tag follows it.
      media.add(POINTER, (_, contextSafe) => {
        const cleanups = all("[data-card]").map((card) => {
          const frame = card.querySelector<HTMLElement>("[data-shot]")!;
          const tag = card.querySelector<HTMLElement>("[data-view]")!;
          const image = frame.querySelectorAll("img, [data-overlay]");
          const tagTo = { x: gsap.quickTo(tag, "x", { duration: 0.25, ease: "power3" }), y: gsap.quickTo(tag, "y", { duration: 0.25, ease: "power3" }) };
          const imageTo = { x: gsap.quickTo(image, "x", { duration: 0.5, ease: "power3" }), y: gsap.quickTo(image, "y", { duration: 0.5, ease: "power3" }) };

          const at = (event: PointerEvent) => {
            const box = frame.getBoundingClientRect();
            return { x: event.clientX - box.left, y: event.clientY - box.top, width: box.width, height: box.height };
          };
          // Right of and below the cursor, flipping to the other side where the frame would cut it off.
          const beside = (p: ReturnType<typeof at>) => ({
            x: p.x + 14 + tag.offsetWidth > p.width ? p.x - 14 - tag.offsetWidth : p.x + 14,
            y: p.y + 14 + tag.offsetHeight > p.height ? p.y - 14 - tag.offsetHeight : p.y + 14,
          });
          const move = contextSafe!((event: PointerEvent) => {
            const p = at(event);
            const to = beside(p);
            tagTo.x(to.x);
            tagTo.y(to.y);
            // At scale 1.07 there is 3.5% spare on each side, so 3% never shows an edge.
            imageTo.x((0.5 - p.x / p.width) * p.width * 0.06);
            imageTo.y((0.5 - p.y / p.height) * p.height * 0.06);
          }) as Handler;
          const enter = contextSafe!((event: PointerEvent) => {
            const p = at(event);
            const to = beside(p);
            gsap.set(tag, to);
            tagTo.x(to.x, to.x);
            tagTo.y(to.y, to.y);
            gsap.to(tag, { autoAlpha: 1, duration: 0.2 });
            gsap.to(image, { scale: 1.07, duration: 0.4 });
          }) as Handler;
          const leave = contextSafe!(() => {
            gsap.to(tag, { autoAlpha: 0, duration: 0.2 });
            gsap.to(image, { scale: 1, duration: 0.4 });
            imageTo.x(0);
            imageTo.y(0);
          }) as Handler;

          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", leave);
          return () => {
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointermove", move);
            card.removeEventListener("pointerleave", leave);
          };
        });
        return () => cleanups.forEach((cleanup) => cleanup());
      });

      return () => {
        ScrollTrigger.removeEventListener("refresh", remeasure);
        page.removeEventListener("click", follow);
      };
    },
    { scope: root },
  );

  return (
    <div id="top" ref={root} className={className}>
      {children}
    </div>
  );
}
