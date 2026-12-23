"use client";

import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/format-date";
import s from "./pages.module.css";

// The tags that split the blog into parts. A post without one of them shows under All.
const TOPICS = ["backend", "frontend", "ai", "career"];
const LABEL: Record<string, string> = { all: "All", ai: "AI" };
const label = (topic: string) => LABEL[topic] ?? topic[0].toUpperCase() + topic.slice(1);

/** The posts below the newest one, with a topic filter. The drawings come in ready-made from the server. */
export function PostList({ posts, art }: { posts: PostMeta[]; art: Record<string, ReactNode> }) {
  const [topic, setTopic] = useState("all");
  const matches = (post: PostMeta, t: string) => t === "all" || post.tags.includes(t);
  const topics = ["all", ...TOPICS.filter((t) => posts.some((post) => matches(post, t)))];
  const [newest] = posts;
  const shown = posts.filter((post) => matches(post, topic) && (topic !== "all" || post !== newest));
  const list = useRef<HTMLUListElement>(null);

  /** Rows that stay slide to their new place, new ones fade in. */
  const pick = (next: string) => {
    const rows = [...list.current!.children] as HTMLElement[];
    const before = rows.map((row) => (row.hidden ? null : row.getBoundingClientRect().top));
    rows.forEach((row) => row.getAnimations().forEach((animation) => animation.cancel()));
    flushSync(() => setTopic(next));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    rows.forEach((row, i) => {
      if (row.hidden) return;
      const from = before[i];
      const moved = from === null ? 0 : from - row.getBoundingClientRect().top;
      if (from !== null && !moved) return;
      row.animate(from === null ? { opacity: [0, 1], translate: ["0 14px", "0 0"] } : { translate: [`0 ${moved}px`, "0 0"] }, { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    });
  };

  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter posts by topic">
        {topics.map((t) => (
          <button key={t} type="button" aria-pressed={t === topic} onClick={() => pick(t)}>
            {label(t)} <span>{posts.filter((post) => matches(post, t)).length}</span>
          </button>
        ))}
      </div>
      <ul ref={list} className={s.rows}>
        {posts.map((post) => (
          <li key={post.slug} hidden={!shown.includes(post)}>
            <Link href={`/blog/${post.slug}`} className={s.row} data-replay>
              <span className={s.thumb} data-morph>{art[post.slug]}</span>
              <span className={s.rowText}>
                <strong>{post.title}</strong>
                <span className={s.rowSummary}>{post.summary}</span>
                <span className={s.meta}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>{post.readingTime} min read</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
