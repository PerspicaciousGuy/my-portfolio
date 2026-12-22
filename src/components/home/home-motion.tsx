"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Handler = (event: PointerEvent) => void;

const REDUCED = "(prefers-reduced-motion: reduce)";
const MOTION = "(prefers-reduced-motion: no-preference)";
const POINTER = `${MOTION} and (hover: hover) and (pointer: fine)`;

/**
 * The homepage's GSAP effects. The page itself stays server-rendered; this
 * wraps it and finds its targets by data attribute. The CSS hides what will be
 * drawn in (underlines, divider lines) only when scripts run and motion is
 * allowed, so without either the page is complete and still.
 */
export function HomeMotion({ className, children }: { className: string; children: ReactNode }) {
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

      media.add(MOTION, (_, contextSafe) => {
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

        // Commit squares fill in a week at a time, seven squares to a column.
        const graph = root.current?.querySelector("[data-graph]");
        if (graph) {
          gsap.from(graph.children, {
            scale: 0,
            opacity: 0,
            duration: 0.3,
            delay: (day: number) => Math.floor(day / 7) * 0.02,
            scrollTrigger: { trigger: graph, start: "top 90%", once: true },
          });
        }

        return () => marks.forEach((mark) => mark.removeEventListener("pointerenter", redraw));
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
