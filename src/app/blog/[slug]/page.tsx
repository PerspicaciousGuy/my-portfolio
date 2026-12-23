import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts } from "@/lib/posts";
import { splitChapters } from "@/lib/chapters";
import { formatDate } from "@/lib/format-date";
import { portrait, site } from "@/data/site";
import { Frame, mailto } from "@/components/home/frame";
import { Art } from "@/components/pages/art";
import { Prose } from "@/components/pages/prose";
import { Toc } from "@/components/pages/toc";
import s from "@/components/pages/pages.module.css";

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

  const { intro, chapters } = splitChapters(post.content);
  const all = await getPosts();
  const at = all.findIndex((p) => p.slug === slug);
  const around = [
    { label: "Older", post: all[at + 1] },
    { label: "Newer", post: all[at - 1] },
  ].filter((n) => n.post);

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
      <Frame current="blog" progress aside={<Toc chapters={chapters} />}>
        <article>
          <div className={s.plate} data-hero>
            <Art slug={slug} />
          </div>
          <header className={s.title}>
            <Link href="/blog" className={s.back}>
              <span aria-hidden="true" data-arrow="left">←</span> All posts
            </Link>
            <h1>{post.title}</h1>
            <p>{post.summary}</p>
            <p className={s.meta}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingTime} min read</span>
              <span>{post.tags.map((tag) => `#${tag}`).join(" ")}</span>
            </p>
          </header>

          <Prose source={intro} lead />
          {chapters.map((c) => (
            <section key={c.id} id={c.id} className={c.title === "What I got wrong" ? `${s.chapter} ${s.wrong}` : s.chapter}>
              <h2>{c.title}</h2>
              <Prose source={c.body} />
            </section>
          ))}
        </article>

        <aside className={s.author}>
          {portrait ? (
            <Image src={portrait} alt="" width={64} height={64} />
          ) : (
            <span aria-hidden="true">
              {site.name
                .split(" ")
                .map((word) => word[0])
                .join("")}
            </span>
          )}
          <p>
            Written by <strong>{site.name}</strong>, {site.role.toLowerCase()}. Have a project or a role in mind? <a href={mailto}>Email me</a> or read{" "}
            <Link href="/resume">my résumé</Link>.
          </p>
        </aside>

        <nav aria-label="More posts" className={s.around}>
          {around.map((n) => (
            <Link key={n.label} href={`/blog/${n.post.slug}`} data-side={n.label} data-replay>
              <span className={s.thumb} data-morph>
                <Art slug={n.post.slug} thumb />
              </span>
              <span className={s.meta}>{n.label}</span>
              <strong>{n.post.title}</strong>
            </Link>
          ))}
        </nav>
      </Frame>
    </>
  );
}
