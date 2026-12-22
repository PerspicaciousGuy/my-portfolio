import Link from "next/link";
import type { Metadata } from "next";
import { getPosts } from "@/lib/posts";
import { Footer } from "@/components/footer";
import { PostList } from "@/components/post-list";

const description = "Notes on backend engineering, APIs and the things I build.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Writing", description, url: "/blog" },
};

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <>
      <main className="page">
        <Link href="/" className="back">
          ← Home
        </Link>
        <h1>Writing</h1>
        <p className="lead">{description}</p>
        {posts.length === 0 ? <p className="muted">Nothing published yet.</p> : <PostList posts={posts} />}
      </main>
      <Footer />
    </>
  );
}
