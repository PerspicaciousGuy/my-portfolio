const THEME_KEY = "hb-theme";

/**
 * Runs before first paint so a dark-theme visitor never sees a white flash.
 * Light until the visitor picks. "auto" is no longer offered, but earlier
 * visitors may have it stored: it is dark from 18:30 to 06:30.
 */
export const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("${THEME_KEY}"),d=new Date(),h=d.getHours()+d.getMinutes()/60;if(s==="night"||(s==="auto"&&(h<6.5||h>=18.5))){var r=document.documentElement;r.classList.add("dark");r.style.colorScheme="dark"}}catch(e){}})();`;

function toggle() {
  const root = document.documentElement;
  const dark = root.classList.toggle("dark");
  root.style.colorScheme = dark ? "dark" : "light";
  try {
    localStorage.setItem(THEME_KEY, dark ? "night" : "day");
  } catch {
    // Private mode: the choice just won't persist.
  }
}

/**
 * Switches the theme. Dark floods out of the button in a circle with a blue rim,
 * and light sends it back in. The browser holds a picture of each theme: the one
 * on top is cut to a disc, the one under it gets a hole slightly larger than the
 * disc, and the blue behind both shows in between (colours in globals.css).
 */
export function switchTheme(button: Element) {
  const root = document.documentElement;
  if (root.dataset.wipe) return;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    toggle();
    return;
  }

  const box = button.getBoundingClientRect();
  const [x, y, w, h] = [box.x + box.width / 2, box.y + box.height / 2, innerWidth, innerHeight];
  const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 2;
  const disc = (r: number) => `circle(${r}px at ${x}px ${y}px)`;
  const hole = (r: number) => {
    const rim = Array.from({ length: 181 }, (_, i) => `${x + r * Math.cos((i * Math.PI) / 90)}px ${y + r * Math.sin((i * Math.PI) / 90)}px`);
    return `polygon(evenodd, 0 0, ${w}px 0, ${w}px ${h}px, 0 ${h}px, 0 0, ${rim.join(", ")}, 0 0)`;
  };

  const out = !root.classList.contains("dark");
  root.dataset.wipe = out ? "out" : "in";
  const transition = document.startViewTransition(toggle);
  transition.ready
    .then(() => {
      const run = (layer: string, shape: (r: number) => string, duration: number) =>
        root.animate({ clipPath: out ? [shape(0), shape(reach)] : [shape(reach), shape(0)] }, { duration, easing: "cubic-bezier(0.6, 0, 0.3, 1)", fill: "both", pseudoElement: `::view-transition-${layer}(root)` });
      run(out ? "new" : "old", disc, out ? 720 : 560);
      run(out ? "old" : "new", hole, out ? 560 : 720);
    })
    // Skipped, for example in a background tab: the theme has still changed.
    .catch(() => {});
  transition.finished.finally(() => delete root.dataset.wipe);
}
