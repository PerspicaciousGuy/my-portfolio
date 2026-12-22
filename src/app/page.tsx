import Image from "next/image";
import Link from "next/link";
import {
  demoVideo,
  education,
  facts,
  featuredProjects,
  intro,
  otherProjects,
  portrait,
  site,
  skills,
  socials,
  work,
  type Project,
} from "@/data/site";
import { getPosts } from "@/lib/posts";
import { Icon } from "@/components/icon";
import { PostList } from "@/components/post-list";
import { Footer } from "@/components/footer";

/** An internal page gets a client-side link; anything else opens in a new tab. */
function Out({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-title`} className="heading">
      {children}
      <span aria-hidden="true">.</span>
    </h2>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="links">
      {project.slug && <Out href={`/work/${project.slug}`}>Case study</Out>}
      {project.live && <Out href={project.live}>Live ↗</Out>}
      {project.repo && <Out href={project.repo}>Source ↗</Out>}
      {project.note && <span className="meta">{project.note}</span>}
    </div>
  );
}

export default async function Home() {
  const posts = (await getPosts()).slice(0, 3);

  return (
    <>
      <main>
        <section className="hero" aria-label="Introduction">
          <div className="who">
            {portrait ? (
              <Image src={portrait} alt={`Photo of ${site.name}`} width={88} height={88} className="avatar" />
            ) : (
              <div className="avatar" aria-hidden="true">
                HB
              </div>
            )}
            <div>
              <h1>{site.name}</h1>
              <p>{site.role}</p>
            </div>
          </div>
          <p className="intro">{intro}</p>
          <ul className="facts">
            {facts.map((f) => (
              <li key={f.text}>
                <Icon name={f.icon} size={16} />
                {"href" in f ? <a href={f.href}>{f.text}</a> : <span>{f.text}</span>}
              </li>
            ))}
          </ul>
          <div className="social-row">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="icon-link" aria-label={s.label}>
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <Heading id="work">Work</Heading>
          {work.map((w) => (
            <details key={w.name} className="entry" open>
              <summary>
                <span className="mark" aria-hidden="true">
                  {w.mark}
                </span>
                <span className="entry-name">
                  <strong>{w.name}</strong>
                  <span className="meta">{w.role}</span>
                </span>
                <span className="period">{w.period}</span>
              </summary>
              <div className="entry-body">
                <p>{w.summary}</p>
                <ul className="bullets">
                  {w.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {w.image && (
                  <Image
                    src={w.image.src}
                    alt={w.image.alt}
                    width={w.image.width}
                    height={w.image.height}
                    sizes="(max-width: 780px) 100vw, 660px"
                    className="shot"
                    priority
                  />
                )}
                <ul className="chips">
                  {w.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="links">
                  {w.links.map((l) => (
                    <Out key={l.href} href={l.href}>
                      {l.label}
                      {l.href.startsWith("/") ? "" : " ↗"}
                    </Out>
                  ))}
                  {w.name === "TraderLark" && demoVideo && <Out href={demoVideo}>Watch the demo ↗</Out>}
                </div>
              </div>
            </details>
          ))}
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <Heading id="projects">Projects</Heading>
          <ul className="cards">
            {featuredProjects.map((p) => (
              <li key={p.name} className="card">
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <span className="meta">{p.stack.join(" · ")}</span>
                <ProjectLinks project={p} />
              </li>
            ))}
          </ul>
          <h3 className="sub">More</h3>
          <ul className="rows">
            {otherProjects.map((p) => (
              <li key={p.name}>
                <div>
                  <strong>{p.name}</strong>
                  <p>{p.blurb}</p>
                </div>
                <ProjectLinks project={p} />
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <Heading id="skills">Skills</Heading>
          <dl className="skills">
            {skills.map((g) => (
              <div key={g.title}>
                <dt>{g.title}</dt>
                <dd>
                  <ul className="chips">
                    {g.items.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className="section" aria-labelledby="education-title">
          <Heading id="education">Education</Heading>
          <ul>
            {education.map((e) => (
              <li key={e.title} className="school">
                <span className="mark" aria-hidden="true">
                  {e.mark}
                </span>
                <span className="entry-name">
                  <strong>{e.title}</strong>
                  <span className="meta">{e.org}</span>
                </span>
                <span className="period">{e.period}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="section" aria-labelledby="writing-title">
          <Heading id="writing">Writing</Heading>
          <PostList posts={posts} />
          <p>
            <Link href="/blog" className="btn">
              All posts
            </Link>
          </p>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-title">
          <Heading id="contact">Contact</Heading>
          <p className="muted">I&apos;m open to remote backend and full-stack roles. Email is the fastest way to reach me.</p>
          <p>
            <a href={`mailto:${site.email}`} className="btn btn-solid">
              Email me
            </a>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
