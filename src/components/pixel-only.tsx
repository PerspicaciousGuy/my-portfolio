"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** The pixel-world chrome, on every page but the homepage, which has its own design. */
export function PixelOnly({ children }: { children: ReactNode }) {
  return usePathname() === "/" ? null : children;
}
