"use client";

import { THEME_KEY } from "@/lib/theme";
import { Icon } from "./icon";

/** Flips the `dark` class on <html>. Which icon shows is decided by CSS. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon-link theme-toggle"
      aria-label="Switch between light and dark theme"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
        } catch {
          // Private windows can refuse storage; the theme still changes for this visit.
        }
      }}
    >
      <span className="moon">
        <Icon name="moon" />
      </span>
      <span className="sun">
        <Icon name="sun" />
      </span>
    </button>
  );
}
