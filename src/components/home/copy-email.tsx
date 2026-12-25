"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { site } from "@/data/site";
import s from "./home.module.css";

/** The address. A click copies it; without scripts or clipboard access it opens the mail app instead. */
export function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const { href } = event.currentTarget;
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      location.href = href;
    }
  };

  return (
    <>
      <a href={`mailto:${site.email}`} onClick={copy} aria-label={`Copy email address ${site.email}`} title="Copy" className={`${s.copy} ${className}`} data-copied={copied || undefined}>
        {site.email}
        <svg viewBox="0 0 12 12" aria-hidden="true" className={s.tick}>
          <path d="M2 6.5 5 9.5 10.5 2.5" pathLength={1} />
        </svg>
      </a>
      <span role="status" className={s.srOnly}>
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
