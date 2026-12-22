"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, Draggable, InertiaPlugin, SplitText);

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

/**
 * The site's GSAP effects. The pages themselves stay server-rendered; this
 * wraps them and finds its targets by data attribute. The CSS hides what will be
 * drawn in (underlines, divider lines) only when scripts run and motion is
 * allowed, so without either the page is complete and still.
 */
export function Motion({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const all = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector, root.current);
      const media = gsap.matchMedia();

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
      all("[data-progress]").forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      });

      media.add(MOTION, (_, contextSafe) => {
        // Line art draws itself when it comes into view, and again on hover.
        // An observer, because filtering the blog list moves rows without a scroll.
        const draw = contextSafe!((art: Element) => {
          const lines = art.querySelectorAll("[data-draw]");
          gsap
            .timeline({ defaults: { overwrite: true } })
            .fromTo(lines, { "--d": 0 }, { "--d": 1, duration: 1.1, ease: "power2.inOut", stagger: { amount: 0.7 } })
            .fromTo(art.querySelectorAll("[data-pop]"), { "--p": 0 }, { "--p": 1, duration: 0.45, ease: "back.out(2.5)", stagger: { amount: 0.5 } }, 0.7);
        }) as (art: Element) => void;
        const seen = new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              seen.unobserve(entry.target);
              draw(entry.target);
            }),
          { threshold: 0.3 },
        );
        all<SVGElement>("[data-art]").forEach((art) => seen.observe(art));
        const replay = (event: Event) => {
          const art = (event.currentTarget as Element).querySelector("[data-art]");
          if (art && !gsap.isTweening(art.querySelectorAll("[data-draw]"))) draw(art);
        };
        const replays = all("[data-replay]");
        if (window.matchMedia("(hover: hover)").matches) replays.forEach((link) => link.addEventListener("pointerenter", replay));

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
        const stops: (() => void)[] = [];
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

        // Section headings assemble from scattered letters, then go back to plain text.
        // Each is split just before it is reached.
        const assemble = contextSafe!((heading: Element) => {
          const split = SplitText.create(heading, { type: "words,chars" });
          gsap.from(split.chars, {
            opacity: 0,
            x: () => gsap.utils.random(-30, 30),
            y: () => gsap.utils.random(-30, 30),
            rotation: () => gsap.utils.random(-90, 90),
            duration: 0.5,
            ease: "back.out(1.5)",
            stagger: 0.04,
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
            onComplete: () => split.revert(),
          });
        }) as (heading: Element) => void;
        all("[data-split]").forEach((heading) => stops.push(whenNear(heading, "0px 0px 300px 0px", () => assemble(heading))));

        return () => {
          seen.disconnect();
          stops.forEach((stop) => stop());
          replays.forEach((link) => link.removeEventListener("pointerenter", replay));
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

      // Social icons lean toward a cursor that comes close.
      media.add(POINTER, (_, contextSafe) => {
        const magnets = all("[data-magnet]").map((icon) => ({
          icon,
          x: gsap.quickTo(icon, "x", { duration: 0.4, ease: "power3" }),
          y: gsap.quickTo(icon, "y", { duration: 0.4, ease: "power3" }),
        }));
        const pull = contextSafe!((event: PointerEvent) => {
          magnets.forEach(({ icon, x, y }) => {
            const box = icon.getBoundingClientRect();
            // Measured from where the icon rests, not from where it has been pulled to.
            const dx = event.clientX - (box.x + box.width / 2 - Number(gsap.getProperty(icon, "x")));
            const dy = event.clientY - (box.y + box.height / 2 - Number(gsap.getProperty(icon, "y")));
            const near = box.width > 0 && Math.hypot(dx, dy) < 56;
            x(near ? dx * 0.4 : 0);
            y(near ? dy * 0.4 : 0);
          });
        }) as Handler;
        const rest = contextSafe!(() => magnets.forEach(({ x, y }) => (x(0), y(0)))) as () => void;
        window.addEventListener("pointermove", pull);
        document.documentElement.addEventListener("pointerleave", rest);
        return () => {
          window.removeEventListener("pointermove", pull);
          document.documentElement.removeEventListener("pointerleave", rest);
        };
      });

      // Project cards: the screenshot leans toward the cursor and a "View" tag follows it.
      media.add(POINTER, (_, contextSafe) => {
        const cleanups = all("[data-card]").map((card) => {
          const frame = card.querySelector<HTMLElement>("[data-shot]")!;
          const tag = card.querySelector<HTMLElement>("[data-view]")!;
          const image = frame.querySelector("img");
          const tagTo = { x: gsap.quickTo(tag, "x", { duration: 0.25, ease: "power3" }), y: gsap.quickTo(tag, "y", { duration: 0.25, ease: "power3" }) };
          const imageTo = image && { x: gsap.quickTo(image, "x", { duration: 0.5, ease: "power3" }), y: gsap.quickTo(image, "y", { duration: 0.5, ease: "power3" }) };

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
            imageTo?.x((0.5 - p.x / p.width) * p.width * 0.06);
            imageTo?.y((0.5 - p.y / p.height) * p.height * 0.06);
          }) as Handler;
          const enter = contextSafe!((event: PointerEvent) => {
            const p = at(event);
            const to = beside(p);
            gsap.set(tag, to);
            tagTo.x(to.x, to.x);
            tagTo.y(to.y, to.y);
            gsap.to(tag, { autoAlpha: 1, duration: 0.2 });
            if (image) gsap.to(image, { scale: 1.07, duration: 0.4 });
          }) as Handler;
          const leave = contextSafe!(() => {
            gsap.to(tag, { autoAlpha: 0, duration: 0.2 });
            if (image) gsap.to(image, { scale: 1, duration: 0.4 });
            imageTo?.x(0);
            imageTo?.y(0);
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

      return () => ScrollTrigger.removeEventListener("refresh", remeasure);
    },
    { scope: root },
  );

  return (
    <div id="top" ref={root} className={className}>
      {children}
    </div>
  );
}
