import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono, Lora, Source_Sans_3, Space_Grotesk } from "next/font/google";
import { site, socials } from "@/data/site";
import { CopyEmail } from "./copy-email";
import { Motion } from "./motion";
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
export const mailto = `mailto:${site.email}`;

type Page = "home" | "work" | "blog" | "resume";
const NAV: { label: string; href: string; page: Page }[] = [
  { label: "Work", href: "/#experience", page: "home" },
  { label: "Projects", href: "/#work", page: "work" },
  { label: "Services", href: "/#services", page: "home" },
  { label: "Blog", href: "/blog", page: "blog" },
  { label: "Resume", href: "/resume", page: "resume" },
];

export function Profiles() {
  return profiles.map((link) => (
    <a key={link.label} href={link.href} aria-label={link.label} className={s.icon} data-magnet>
      <Image src={`/home/logos/${ICONS[link.label]}.svg`} alt="" width={18} height={18} />
    </a>
  ));
}

type Props = {
  /** The nav entry this page belongs to, if any. */
  current?: Page;
  /** Takes the place of the email rail on the right. */
  aside?: ReactNode;
  /** Shows how far down the page the reader is, under the header. */
  progress?: boolean;
  children: ReactNode;
};

/** What every page shares: fonts and tokens, side rails, header, hatched column and footer. */
export function Frame({ current, aside, progress, children }: Props) {
  return (
    <Motion className={`${s.root} ${FONTS}`}>
      <span aria-hidden="true" className={s.glow} data-glow />
      <div className={`${s.rail} ${s.railLeft}`}>
        <div>
          <span className={s.line} />
          <Profiles />
          <span className={s.line} />
        </div>
      </div>
      {aside ?? (
        <div className={`${s.rail} ${s.railRight}`}>
          <div>
            <span className={s.line} />
            <CopyEmail className={s.email} />
            <span className={s.line} />
          </div>
        </div>
      )}

      <div className={s.column}>
        <header className={s.header}>
          <Link href="/" className={s.brand}>
            {site.name}
          </Link>
          <nav aria-label="Primary" className={s.nav} data-nav>
            {NAV.map(({ label, href, page }) =>
              href.startsWith("/#") && current === "home" ? (
                <a key={label} href={href.slice(1)}>
                  {label}
                </a>
              ) : (
                <Link key={label} href={href} aria-current={current === page ? "page" : undefined}>
                  {label}
                </Link>
              ),
            )}
            <span className={s.indicator} data-indicator aria-hidden="true" />
          </nav>
          <div className={s.headerIcons}>
            {profiles.slice(0, 2).map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} className={s.icon} data-magnet>
                <Image src={`/home/logos/${ICONS[link.label]}.svg`} alt="" width={18} height={18} />
              </a>
            ))}
            <ThemeButton />
          </div>
          {progress && <span className={s.progress} data-progress aria-hidden="true" />}
        </header>

        <main className={s.main}>{children}</main>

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
              <Link href="/#experience">Experience</Link>
              <Link href="/#work">Projects</Link>
              <Link href="/#services">Services</Link>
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
    </Motion>
  );
}
