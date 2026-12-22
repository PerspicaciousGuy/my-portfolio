import { home, site, socials, type HomeProject } from "@/data/site";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

/** A plain-text summary of the site for language models (llmstxt.org). */
export async function GET() {
  const posts = await getPosts();
  const link = (name: string, href: string, note: string) =>
    `- [${name}](${href.startsWith("/") ? site.url + href : href}): ${note}`;

  const text = [
    `# ${site.name}`,
    "",
    `> ${site.role} in ${site.location}. ${site.tagline}`,
    "",
    `${home.availability}. Email: ${site.email}`,
    "",
    "## Projects",
    ...([...home.live, ...home.building] as HomeProject[]).map((p) => (p.href ? link(p.name, p.href, p.blurb) : `- ${p.name}: ${p.blurb}`)),
    "",
    "## Writing",
    ...posts.map((p) => link(p.title, `/blog/${p.slug}`, p.summary)),
    "",
    "## Elsewhere",
    link("Résumé", "/resume", "Education, skills and projects"),
    ...socials.filter((s) => s.label !== "Email").map((s) => link(s.label, s.href, s.handle)),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
