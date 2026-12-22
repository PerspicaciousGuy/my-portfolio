import Link from "next/link";
import { formatDate } from "@/lib/format-date";
import type { PostMeta } from "@/lib/posts";

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`}>
            <span className="posts-title">{p.title}</span>
            <span className="meta">
              <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingTime} min read
            </span>
            <span className="muted">{p.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
