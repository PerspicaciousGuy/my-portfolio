"use client";

import { useEffect, useRef } from "react";
import { scenes, type SceneName } from "@/lib/scenes";
import s from "./home.module.css";

const COLUMN = 768;
const GUTTER = 56;

/**
 * A pixel scene behind the column, by day in the light theme and by night in the dark one.
 * The drawing is only loaded where there is room for it. `gutters` keeps it off the strips
 * beside the column, for pages that use them.
 */
export function Scenery({ scene = "lighthouse", gutters = false }: { scene?: SceneName; gutters?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let draw: ((t: number) => void) | undefined;
    let frame = 0;
    let last = 0;
    let gone = false;

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 66) return; // 15 a second is plenty for pixels
      last = now;
      draw!(now / 1000);
    };
    const setUp = async () => {
      cancelAnimationFrame(frame);
      if (getComputedStyle(canvas).display === "none") return;
      const [{ stage }, picture] = await Promise.all([import("@/lib/scenes/kit"), scenes[scene]()]);
      if (gone) return;
      cancelAnimationFrame(frame);
      const room = document.documentElement.clientWidth;
      const scale = innerHeight < 820 ? 2 : 3; // the height in the CSS goes with this
      const width = Math.ceil(room / scale);
      canvas.style.width = `${width * scale}px`;
      draw = stage(picture.scene, canvas, width, ((room - COLUMN) / 2 - (gutters ? GUTTER : 0)) / scale, document.documentElement.classList.contains("dark"));
      draw(still.matches ? 0 : performance.now() / 1000);
      if (!still.matches) frame = requestAnimationFrame(loop);
    };

    setUp();
    const theme = new MutationObserver(setUp);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    addEventListener("resize", setUp);
    still.addEventListener("change", setUp);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      theme.disconnect();
      removeEventListener("resize", setUp);
      still.removeEventListener("change", setUp);
    };
  }, [scene, gutters]);

  return <canvas ref={ref} aria-hidden="true" className={gutters ? `${s.scenery} ${s.clear}` : s.scenery} />;
}
