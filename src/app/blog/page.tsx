import Link from "next/link";
import type { Metadata } from "next";
import { getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/format-date";
import { Frame } from "@/components/home/frame";
import { Scenery } from "@/components/home/scenery";
import { Art } from "@/components/pages/art";
import { PostList } from "@/components/pages/post-list";
import s from "@/components/pages/pages.module.css";

const description = "Notes on backend engineering, APIs and the things I build.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Writing", description, url: "/blog" },
};

export default async function BlogIndex() {
  const posts = (await getPosts()).map(({ slug, title, summary, date, readingTime, tags }) => ({ slug, title, summary, date, readingTime, tags }));
  const [newest] = posts;

  return (
    <Frame current="blog" sides={<Scenery />}>
      <header className={s.masthead}>
        <h1>Blog</h1>
        <p>{description}</p>
      </header>
      {newest && (
        <>
          <Link href={`/blog/${newest.slug}`} className={s.feature} data-replay>
            <span className={s.plate} data-morph>
              <Art slug={newest.slug} />
            </span>
            <span className={s.featureText}>
              <strong>{newest.title}</strong>
              <span>{newest.summary}</span>
              <span className={s.meta}>
                <time dateTime={newest.date}>{formatDate(newest.date)}</time>
                <span>{newest.readingTime} min read</span>
              </span>
            </span>
          </Link>
          <PostList posts={posts} art={Object.fromEntries(posts.map((post) => [post.slug, <Art key={post.slug} slug={post.slug} thumb />]))} />
        </>
      )}
    </Frame>
  );
}
