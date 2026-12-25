import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { home, type HomeProject } from "@/data/site";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/case-studies";
import { splitChapters } from "@/lib/chapters";
import { Frame } from "@/components/home/frame";
import { Scenery } from "@/components/home/scenery";
import { Chips } from "@/components/home/home";
import { Shot } from "@/components/home/shot";
import { Art } from "@/components/pages/art";
import { Prose } from "@/components/pages/prose";
import { Toc } from "@/components/pages/toc";
import s from "@/components/pages/pages.module.css";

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

/** The homepage card for a project holds its screenshot and colour. */
const cardFor = (name: string) => (home.live as HomeProject[]).find((p) => p.name === name);

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const { project } = study;
  const { intro, chapters } = splitChapters(study.content);
  const slugs = getCaseStudySlugs();
  const next = await getCaseStudy(slugs[(slugs.indexOf(slug) + 1) % slugs.length]);
  const card = cardFor(project.name);
  const nextImage = next && cardFor(next.project.name)?.image;

  return (
    <Frame current="work" progress sides={<Scenery scene={project.scene} gutters />} aside={<Toc chapters={chapters} />}>
      <article style={{ "--tint": card?.color ?? "var(--blue)" } as CSSProperties}>
        <header className={s.title}>
          <Link href="/#work" className={s.back}>
            <span aria-hidden="true" data-arrow="left">←</span> All projects
          </Link>
          <h1>{project.name}</h1>
          <p>{study.summary}</p>
          <div className={s.actions}>
            {project.live && (
              <a href={project.live} className={s.primary}>
                {project.liveLabel ?? "Open it live"} <span aria-hidden="true" data-arrow="up">↗</span>
              </a>
            )}
            {project.repo && (
              <a href={project.repo} className={s.secondary}>
                Source <span aria-hidden="true" data-arrow="up">↗</span>
              </a>
            )}
          </div>
        </header>

        <div className={s.stage} data-stage>
          <div className={s.screen} data-screen>
            <span aria-hidden="true" className={s.chrome}>
              <i />
              <i />
              <i />
              <b>{project.live?.replace("https://", "")}</b>
            </span>
            <div className={s.shot} data-hero>{card?.image ? <Shot image={card.image} priority sizes="(max-width: 768px) 92vw, 660px" /> : <Art slug={slug} />}</div>
          </div>
        </div>

        <dl className={s.spec}>
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <ul className={s.stack}>
          <Chips names={project.stack} />
        </ul>

        {intro && <Prose source={intro} />}
        {chapters.map((c) => (
          <section key={c.id} id={c.id} className={c.title === "What I got wrong" ? `${s.chapter} ${s.wrong}` : s.chapter}>
            <span aria-hidden="true" className={s.numeral}>
              <svg viewBox="0 0 28 40" className={s.knot}>
                <path d="M14 0C19 8 26 14 23 22S11 31 7 25S11 11 17 16S8 30 14 40" />
              </svg>
              <b>{c.n}</b>
            </span>
            <h2>{c.title}</h2>
            <Prose source={c.body} />
          </section>
        ))}
      </article>

      {next && (
        <Link href={`/work/${next.slug}`} className={s.next} data-replay>
          <span className={s.nextShot} data-morph>{nextImage ? <Shot image={nextImage} decorative sizes="(max-width: 640px) 92vw, 340px" /> : <Art slug={next.slug} thumb />}</span>
          <span>
            <span className={s.meta}>Next case study</span>
            <strong>{next.project.name}</strong>
            <span>{next.project.blurb}</span>
          </span>
        </Link>
      )}
    </Frame>
  );
}
