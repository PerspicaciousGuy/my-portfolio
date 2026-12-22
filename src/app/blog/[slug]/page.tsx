import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/format-date";
import { site } from "@/data/site";
import { Footer } from "@/components/footer";
import { Prose } from "@/components/prose";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      url: `/blog/${slug}`,
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const all = await getPosts();
  const at = all.findIndex((p) => p.slug === slug);
  const next = all.length > 1 ? all[(at + 1) % all.length] : null;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    keywords: post.tags.join(", "),
    inLanguage: "en",
    mainEntityOfPage: `${site.url}/blog/${slug}`,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }}
      />
      <main className="page">
        <Link href="/blog" className="back">
          ← Writing
        </Link>
        <h1>{post.title}</h1>
        <p className="meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read · {post.tags.join(", ")}
        </p>
        <p className="lead">{post.summary}</p>
        <Prose source={post.content} />
        {next && next.slug !== slug && (
          <Link href={`/blog/${next.slug}`} className="next">
            <span className="meta">Next post</span>
            <br />
            <strong>{next.title}</strong>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
