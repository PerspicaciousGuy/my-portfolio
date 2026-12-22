"use client";

import { useState, type ReactNode } from "react";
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

  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter posts by topic">
        {topics.map((t) => (
          <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {label(t)} <span>{posts.filter((post) => matches(post, t)).length}</span>
          </button>
        ))}
      </div>
      <ul className={s.rows}>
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
