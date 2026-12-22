import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/case-studies";
import { Footer } from "@/components/footer";
import { Prose } from "@/components/prose";

export async function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.project.name,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: study.project.name, description: study.summary, type: "article", url: `/work/${slug}` },
    twitter: { card: "summary_large_image", title: study.project.name, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const { project } = study;
  const slugs = getCaseStudySlugs();
  const nextSlug = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  const next = nextSlug !== slug ? await getCaseStudy(nextSlug) : null;

  return (
    <>
      <main className="page">
        <Link href="/#projects" className="back">
          ← Back
        </Link>
        <h1>{project.name}</h1>
        <p className="lead">{study.summary}</p>
        <div className="links">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              Live ↗
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer">
              Source ↗
            </a>
          )}
        </div>
        <dl className="fact-grid">
          {study.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <Prose source={study.content} />
        {next && (
          <Link href={`/work/${next.slug}`} className="next">
            <span className="meta">Next case study</span>
            <br />
            <strong>{next.project.name}</strong>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
