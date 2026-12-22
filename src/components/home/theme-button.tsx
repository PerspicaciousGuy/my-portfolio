"use client";

import { switchTheme } from "@/lib/theme";
import s from "./home.module.css";

/** A moon in light, a sun in dark: a second disc bites into the first, and slides off as the rays come out. */
export function ThemeButton() {
  return (
    <button type="button" onClick={(event) => switchTheme(event.currentTarget)} aria-label="Switch light or dark theme" className={`${s.icon} ${s.themeButton}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <mask id="moon">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="17" cy="7" r="7" fill="#000" className={s.bite} />
        </mask>
        <circle cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" mask="url(#moon)" className={s.orb} />
        <g className={s.rays}>
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
