import type { Metadata } from "next";
import { about, alsoUsed, home, resumeProjects, site, skills, socials } from "@/data/site";
import { Frame, mailto } from "@/components/home/frame";
import { Text } from "@/components/home/home";
import { PrintButton } from "@/components/pages/print-button";
import s from "@/components/pages/pages.module.css";

const description = `Résumé of ${site.name}, ${site.role}. Node.js, Next.js, TypeScript, PostgreSQL.`;

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title: "Résumé", description, url: "/resume" },
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** The résumé. `@media print` in the stylesheet turns the same markup into the PDF. */
export default function ResumePage() {
  const { experience, education } = home;
  const links = socials.filter((link) => link.label === "LinkedIn" || link.label === "GitHub");

  return (
    <Frame current="resume">
      <article className={s.resume}>
        <header>
          <h1>{site.name}</h1>
          <p>
            {site.role}, {site.location}
          </p>
          <ul>
            <li>
              <a href={mailto}>{site.email}</a>
            </li>
            <li>
              <a href={site.url}>{bare(site.url)}</a>
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{bare(link.href)}</a>
              </li>
            ))}
          </ul>
          <PrintButton className={s.primary} />
        </header>

        <section>
          <h2>Summary</h2>
          <p className={s.summary}>
            {about.paragraphs[0]} {about.paragraphs[1]}
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          <div>
            <div className={s.entry}>
              <h3>{experience.title}</h3>
              <span>{experience.period}</span>
            </div>
            <p>{experience.summary}</p>
            <ul className={s.points}>
              {experience.points.map((point, i) => (
                <li key={i}>
                  <Text parts={point} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2>Projects</h2>
          <ul className={s.projects}>
            {resumeProjects.map((project) => {
              const url = project.live ?? project.repo;
              return (
                <li key={project.name}>
                  <div className={s.entry}>
                    <h3>{url ? <a href={url}>{project.name}</a> : project.name}</h3>
                    <span>{project.year}</span>
                  </div>
                  <p>{project.blurb}</p>
                  <p className={s.where}>{url ? bare(url) : project.note}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h2>Skills</h2>
          <dl>
            {[...skills, { title: "Also used", items: alsoUsed }].map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Education</h2>
          <div className={s.entry}>
            <h3>{education.degree}</h3>
            <span>{education.period}</span>
          </div>
        </section>
      </article>
    </Frame>
  );
}
