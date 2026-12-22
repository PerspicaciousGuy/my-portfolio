"use client";

import { useTheme } from "@/lib/use-theme";

/** Light and dark for the homepage. Shares the stored choice with the other pages. */
export function ThemeButton({ className }: { className?: string }) {
  const { setMode } = useTheme();

  const toggle = () => {
    const root = document.documentElement;
    const dark = root.classList.contains("dark") && "chosen" in root.dataset;
    root.dataset.chosen = "";
    setMode(dark ? "day" : "night");
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch light or dark theme" className={className}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
