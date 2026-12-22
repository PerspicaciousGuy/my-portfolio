import type { Metadata } from "next";
import Link from "next/link";
import { education, resumeProjects, site, skills, socials, work } from "@/data/site";
import { ResumeActions } from "@/components/resume-actions";
import { Footer } from "@/components/footer";

const description = `Résumé of ${site.name}, ${site.role}. Node.js, Next.js, TypeScript, PostgreSQL.`;

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title: "Résumé", description, url: "/resume" },
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const summary =
  "Self-taught full-stack developer. I build TraderLark, a live trading journal with 30 users, on Next.js, TypeScript and PostgreSQL, and a public exercise catalog API. Open to remote roles.";

/** The résumé. Everything under .resume is what prints. */
export default function ResumePage() {
  const links = socials.filter((s) => s.label === "GitHub" || s.label === "LinkedIn");
  const others = resumeProjects.filter((p) => !work.some((w) => w.name === p.name));

  const plain = [
    site.name,
    site.role,
    `${site.location} · ${site.email}`,
    [bare(site.url), ...links.map((s) => bare(s.href))].join(" · "),
    "",
    "SUMMARY",
    summary,
    "",
    "WORK",
    ...work.flatMap((w) => [`${w.name} · ${w.role} (${w.period})`, ...w.bullets.map((b) => `- ${b}`), ""]),
    "PROJECTS",
    ...others.map((p) => `${p.name} (${p.year}): ${p.blurb}${p.repo ? ` ${bare(p.repo)}` : ""}`),
    "",
    "SKILLS",
    ...skills.map((g) => `${g.title}: ${g.items.join(", ")}`),
    "",
    "EDUCATION",
    ...education.map((e) => `${e.title}, ${e.org} (${e.period})`),
  ].join("\n");

  return (
    <>
      <main>
        <div className="page" style={{ paddingBottom: 0 }}>
          <Link href="/" className="back">
            ← Back
          </Link>
        </div>
        <ResumeActions text={plain} />
        <article className="resume">
          <h1>{site.name}</h1>
          <p>
            <strong>{site.role}</strong> · {site.location}
          </p>
          <p className="muted">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {[{ href: site.url }, ...links].map((s) => (
              <span key={s.href}>
                {" · "}
                <a href={s.href}>{bare(s.href)}</a>
              </span>
            ))}
          </p>

          <h2>Summary</h2>
          <p>{summary}</p>

          <h2>Work</h2>
          {work.map((w) => (
            <div key={w.name} className="item">
              <div className="row">
                <h3>
                  {w.name} · {w.role}
                </h3>
                <span className="meta">{w.period}</span>
              </div>
              <ul>
                {w.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}

          <h2>Projects</h2>
          {others.map((p) => (
            <div key={p.name} className="item">
              <div className="row">
                <h3>{p.name}</h3>
                <span className="meta">{p.year}</span>
              </div>
              <p>{p.blurb}</p>
              {p.repo && <p className="meta">{bare(p.repo)}</p>}
            </div>
          ))}

          <h2>Skills</h2>
          {skills.map((g) => (
            <p key={g.title}>
              <strong>{g.title}:</strong> {g.items.join(", ")}
            </p>
          ))}

          <h2>Education</h2>
          {education.map((e) => (
            <div key={e.title} className="row">
              <span>
                <strong>{e.title}</strong> · {e.org}
              </span>
              <span className="meta">{e.period}</span>
            </div>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
