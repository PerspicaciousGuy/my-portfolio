import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono, Lora, Source_Sans_3, Space_Grotesk } from "next/font/google";
import { home, logos, portrait, shippingSince, site, socials, type HomeProject, type Rich } from "@/data/site";
import { HomeMotion } from "./home-motion";
import { ThemeButton } from "./theme-button";
import s from "./home.module.css";

const sans = Source_Sans_3({ subsets: ["latin"], variable: "--home-sans" });
const serif = Lora({ subsets: ["latin"], style: "italic", weight: "500", variable: "--home-serif" });
const head = Space_Grotesk({ subsets: ["latin"], weight: "500", variable: "--home-head" });
const ui = Geist({ subsets: ["latin"], variable: "--home-ui" });
const mono = Geist_Mono({ subsets: ["latin"], weight: "400", variable: "--home-mono" });
const FONTS = [sans, serif, head, ui, mono].map((f) => f.variable).join(" ");

const ICONS: Record<string, string> = { GitHub: "github", LinkedIn: "linkedin", X: "x", Instagram: "instagram" };
const profiles = Object.keys(ICONS).map((label) => socials.find((link) => link.label === label)!);
const mailto = `mailto:${site.email}`;
const yearsSince = (iso: string) => Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / (365.25 * 24 * 3600 * 1000)));

function Text({ parts }: { parts: Rich }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return part;
    const className = [part.mark && s.mark, part.accent && s.accent, part.strong && s.strong].filter(Boolean).join(" ");
    return part.href ? (
      <Link key={i} href={part.href} className={className} data-mark={part.mark || undefined}>
        {part.text}
      </Link>
    ) : (
      <span key={i} className={className} data-mark={part.mark || undefined}>
        {part.text}
      </span>
    );
  });
}

function Logo({ name, size = 12 }: { name: string; size?: number }) {
  return logos[name] ? <Image src={`/home/logos/${logos[name]}.svg`} alt="" width={size} height={size} /> : null;
}

function Chips({ names }: { names: string[] }) {
  return names.map((name) => (
    <li key={name} className={s.chip}>
      <Logo name={name} />
      {name}
    </li>
  ));
}

function Profiles() {
  return profiles.map((link) => (
    <a key={link.label} href={link.href} aria-label={link.label} className={s.icon} data-magnet>
      <Image src={`/home/logos/${ICONS[link.label]}.svg`} alt="" width={18} height={18} />
    </a>
  ));
}

function Fact({ path, children }: { path: string; children: ReactNode }) {
  return (
    <li>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
      <span>{children}</span>
    </li>
  );
}

function Divider() {
  return (
    <div className={s.band} aria-hidden="true" data-band>
      <span />
      <i />
      <span />
    </div>
  );
}

function Card({ project }: { project: HomeProject }) {
  const { name, status, blurb, href, image, stack, color } = project;
  const body = (
    <>
      <div className={image ? s.shot : `${s.shot} ${s.plate}`} data-shot>
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, 350px" className={image.centered ? s.centered : undefined} />
        ) : (
          <span aria-hidden="true">{name}</span>
        )}
        <div className={s.badges} aria-hidden="true">
          {stack.map((tech) => (
            <span key={tech}>
              <Logo name={tech} size={13} />
            </span>
          ))}
        </div>
        {href && (
          <span className={s.view} data-view aria-hidden="true">
            View →
          </span>
        )}
      </div>
      <div className={s.cardTitle}>
        <span aria-hidden="true" style={{ color }}>
          {name[0]}
        </span>
        <h4>{name}</h4>
      </div>
      <p className={s.status}>{status}</p>
      <p className={s.blurb}>{blurb}</p>
    </>
  );
  return href ? (
    <Link href={href} className={s.card} data-card>
      {body}
    </Link>
  ) : (
    <div className={s.card}>{body}</div>
  );
}

/** Last 53 weeks of GitHub contributions, one square a day. */
function Commits({ weeks }: { weeks: number[][] }) {
  const days = weeks.flat();
  const total = days.reduce((sum, count) => sum + count, 0);
  const level = (count: number) => (count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4);

  return (
    <section aria-labelledby="commits">
      <h2 id="commits" className={s.h2} data-split>
        A year in commits
      </h2>
      <p className={s.sub}>{total.toLocaleString("en-US")} contributions on GitHub in the last year.</p>
      <div className={s.graphScroll}>
        <div className={s.graph} data-graph role="img" aria-label={`GitHub contribution graph: ${total} contributions in the last year`}>
          {days.map((count, i) => (
            <i key={i} data-level={level(count)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home({ weeks }: { weeks: number[][] | null }) {
  const { experience, education } = home;

  return (
    <HomeMotion className={`${s.root} ${FONTS}`}>
      <div className={`${s.rail} ${s.railLeft}`}>
        <div>
          <span className={s.line} />
          <Profiles />
          <span className={s.line} />
        </div>
      </div>
      <div className={`${s.rail} ${s.railRight}`}>
        <div>
          <span className={s.line} />
          <a href={mailto} className={s.email}>
            {site.email}
          </a>
          <span className={s.line} />
        </div>
      </div>

      <div className={s.column}>
        <header className={s.header}>
          <Link href="/" className={s.brand}>
            {site.name}
          </Link>
          <nav aria-label="Primary" className={s.nav} data-nav>
            <a href="#experience">Work</a>
            <a href="#work">Projects</a>
            <a href="#services">Services</a>
            <Link href="/blog">Blog</Link>
            <Link href="/resume">Resume</Link>
            <span className={s.indicator} data-indicator aria-hidden="true" />
          </nav>
          <div className={s.headerIcons}>
            {profiles.slice(0, 2).map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} className={s.icon} data-magnet>
                <Image src={`/home/logos/${ICONS[link.label]}.svg`} alt="" width={18} height={18} />
              </a>
            ))}
            <ThemeButton className={`${s.icon} ${s.themeButton}`} />
          </div>
        </header>

        <main className={s.main}>
          <section aria-labelledby="intro">
            <div className={s.who}>
              {portrait ? (
                <Image src={portrait} alt={site.name} width={80} height={80} className={s.photo} />
              ) : (
                <span aria-hidden="true" className={s.photo}>
                  {site.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </span>
              )}
              <div>
                <h1 id="intro">{site.name}</h1>
                <p>
                  {site.role} · <span>{home.availability}</span>
                </p>
              </div>
            </div>
            <p className={s.bio}>
              <Text parts={home.bio} />
            </p>
            <p className={s.note}>
              <Text parts={home.note} />
            </p>
            <ul className={s.facts}>
              <Fact path="M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2">{yearsSince(shippingSince)} years shipping code in public</Fact>
              <Fact path="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z">{site.location}</Fact>
              <Fact path="m16 18 6-6-6-6M8 6l-6 6 6 6">{home.stackLine.join(" · ")}</Fact>
              <Fact path="M3 5h18v14H3zM3 7l9 6 9-6">
                <a href={mailto}>{site.email}</a>
              </Fact>
            </ul>
            <div className={s.profiles}>
              <Profiles />
            </div>
          </section>

          <Divider />

          <section id="experience" aria-labelledby="experience-title">
            <h2 id="experience-title" className={s.h2} data-split>
              Experience
            </h2>
            <details className={s.job} open>
              <summary>
                <span aria-hidden="true" className={s.jobMark}>
                  &lt;/&gt;
                </span>
                <span className={s.jobName}>
                  <strong>{experience.title}</strong>
                  <span>{experience.org}</span>
                </span>
                <span className={s.period}>{experience.period}</span>
                <span aria-hidden="true" className={s.chevron}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <div className={s.jobBody}>
                <p>{experience.summary}</p>
                <ul>
                  {experience.points.map((point, i) => (
                    <li key={i}>
                      <Text parts={point} />
                    </li>
                  ))}
                </ul>
                <ul className={s.chips}>
                  <Chips names={experience.stack} />
                </ul>
              </div>
            </details>
          </section>

          <Divider />

          <section id="work" aria-labelledby="work-title">
            <div className={s.headRow}>
              <h2 id="work-title" className={s.h2} data-split>
                Projects
              </h2>
              <a href={socials.find((link) => link.label === "GitHub")!.href} className={s.more}>
                All on GitHub →
              </a>
            </div>
            <p className={s.sub}>Highlights. The rest are on my GitHub.</p>
            <h3 className={s.group}>Live</h3>
            <div className={s.cards}>
              {home.live.map((project) => (
                <Card key={project.name} project={project} />
              ))}
            </div>
            <h3 className={s.group}>I&apos;m building</h3>
            <div className={s.cards}>
              {home.building.map((project) => (
                <Card key={project.name} project={project} />
              ))}
            </div>
          </section>

          <Divider />

          <section id="services" aria-labelledby="services-title">
            <h2 id="services-title" className={s.h2} data-split>
              Services I offer
            </h2>
            <p className={s.sub}>Freelance work I take directly, by email.</p>
            <ol className={s.services}>
              {home.services.map((service, i) => (
                <li key={service.title}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </li>
              ))}
            </ol>
            <a href={`${mailto}?subject=Project%20enquiry`} className={s.pill}>
              Email me about a project
            </a>
          </section>

          <Divider />

          <section id="skills" aria-labelledby="skills-title" className={s.playground}>
            <div className={s.headRow}>
              <h2 id="skills-title" className={s.h2} data-split>
                Skills
              </h2>
              <button type="button" className={s.reset} data-reset hidden>
                Put them back
              </button>
            </div>
            <ul className={`${s.chips} ${s.skills}`} data-skills>
              <Chips names={home.skills} />
            </ul>
          </section>

          <Divider />

          <section aria-labelledby="education-title">
            <h2 id="education-title" className={`${s.h2} ${s.serif}`} data-split>
              Education
            </h2>
            <div className={s.school}>
              <span aria-hidden="true">BCA</span>
              <div>
                <h3>{education.degree}</h3>
                <p>{education.period}</p>
              </div>
            </div>
          </section>

          {weeks && (
            <>
              <Divider />
              <Commits weeks={weeks} />
            </>
          )}
        </main>

        <footer id="contact" className={s.footer}>
          <div className={s.columns}>
            <div>
              <h2>Writing</h2>
              <Link href="/blog">Blog</Link>
              <a href="/rss.xml">RSS feed</a>
              <a href="/llms.txt">llms.txt</a>
            </div>
            <div>
              <h2>Work</h2>
              <a href="#experience">Experience</a>
              <a href="#work">Projects</a>
              <a href="#services">Services</a>
              <Link href="/resume">Resume</Link>
            </div>
            <div>
              <h2>Elsewhere</h2>
              {profiles.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            <div>
              <h2>Contact</h2>
              <a href={mailto}>Email</a>
            </div>
          </div>
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location.split(",")[0]}, India
          </p>
        </footer>
      </div>
    </HomeMotion>
  );
}
