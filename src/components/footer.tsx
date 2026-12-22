import Link from "next/link";
import { site, socials } from "@/data/site";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Writing",
    links: [{ label: "Blog", href: "/blog" }],
  },
  {
    title: "Work",
    links: [
      { label: "Experience", href: "/#work" },
      { label: "Projects", href: "/#projects" },
      { label: "Résumé", href: "/resume" },
    ],
  },
  {
    title: "Elsewhere",
    links: socials.map((s) => ({ label: s.label, href: s.href })),
  },
  {
    title: "Contact",
    links: [{ label: "Email", href: `mailto:${site.email}` }],
  },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cols">
        {columns.map((c) => (
          <div key={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("/") ? <Link href={l.href}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="copyright">
        © 2026 {site.name} · {site.city}, India
      </p>
    </footer>
  );
}
