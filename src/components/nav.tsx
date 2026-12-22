import Link from "next/link";
import { navLinks, site, socials } from "@/data/site";
import { Icon } from "./icon";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="wordmark">
        {site.name}
      </Link>
      <nav aria-label="Main">
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="nav-icons">
        {socials.slice(0, 2).map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="icon-link nav-social" aria-label={s.label}>
            <Icon name={s.icon} />
          </a>
        ))}
        <ThemeToggle />
      </div>
    </header>
  );
}
