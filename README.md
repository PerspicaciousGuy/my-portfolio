# Harshit Bishnoi — Portfolio

Personal portfolio site: a one-page homepage, case studies, a blog, and a
printable résumé.

**Live:** _not deployed yet_

## Stack

- **Next.js 16** (App Router, Turbopack) and **React 19**
- **TypeScript**
- **CSS Modules**, with Tailwind CSS v4 for the base reset
- **GSAP** for motion
- **MDX** content via `next-mdx-remote` and `gray-matter`
- **Vercel Analytics** and **Speed Insights**

## Routes

| Route | What it is |
| --- | --- |
| `/` | Homepage: intro, experience, projects, services, skills, education, commit graph, footer |
| `/work/[slug]` | Case studies as a quest log, from `src/content/work/*.mdx` |
| `/blog`, `/blog/[slug]` | Writing as a shelf of cartridges and a reader mode, from `src/content/posts/*.mdx` |
| `/resume` | Résumé as a paper sheet; only the sheet prints |
| `/rss.xml`, `/llms.txt` | Post feed and a plain-text site summary |
| `/api/playground` | Proxy for the live ExerciseDB API console |

Sitemap, robots and the Open Graph image are generated in `src/app`.

## Editing content

- **Site copy** is typed data in [`src/data/site.ts`](src/data/site.ts). The
  homepage reads the `home` object there (bio, experience, project cards,
  services, skills, education). The résumé, case studies and structured data
  read `projects`, `skills`, `about` and `timeline`, so a new project goes in
  both `home` and `projects`.
- **Case studies** and **posts** are MDX files with frontmatter in
  `src/content/work` and `src/content/posts`.
- **Playground requests** are listed in `src/data/playground.ts`.

## Environment variables

All are optional. Features that need a missing variable switch themselves off
rather than failing.

| Variable | Used for | Without it |
| --- | --- | --- |
| `GITHUB_TOKEN` | Contribution graph on the homepage | The graph is not rendered |
| `EXERCISEDB_DEMO_KEY` | API playground (kept server-side) | Playground requests fail |

Put them in `.env.local` for local development.

## Design

Every page is a light, single-column page with its own fonts and CSS modules,
and a dark theme (`src/lib/theme.ts`). The shared frame, the homepage and the
motion are in `components/home`; the blog, case studies, résumé and 404 are in
`components/pages`.

- **Drawings:** `components/pages/art.tsx` has one line drawing per post. The
  same drawing is the post's cover, its thumbnail and its share card.
- **Share cards:** `src/lib/share-card.tsx` draws the link preview of every page
  at build time.
- **404:** `components/pages/loose-end.tsx`, a thread to plug into a page.
- **Case studies** split the MDX at each `##` into numbered chapters
  (`lib/chapters.ts`); `<Playground />` is the live API console.
- **Reduced motion and no JavaScript:** everything is visible and still.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build   # production build
```

## Structure

```
src/
  app/                 routes, API handlers, global styles
  components/
    home/              shared frame, homepage, motion
    pages/             blog, case studies, résumé, 404, drawings
  content/
    posts/             blog posts (MDX)
    work/              case studies (MDX)
  data/                site.ts (all copy), playground.ts
  lib/                 posts, case studies, GitHub, theme, share cards
```
