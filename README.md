# Harshit Bishnoi — Portfolio

Personal portfolio site: a one-page homepage, case studies, a blog, and a
printable résumé.

**Live:** _not deployed yet_

## Stack

- **Next.js 16** (App Router) and **React 19**
- **TypeScript**
- **Tailwind CSS v4** (preflight only; the design is plain CSS in `src/app/globals.css`)
- Source Sans 3, Source Serif 4 and JetBrains Mono through `next/font`
- **MDX** content via `next-mdx-remote` and `gray-matter`
- **Vercel Analytics** and **Speed Insights**

## Routes

| Route | What it is |
| --- | --- |
| `/` | Homepage: intro, work, projects, skills, education, writing, contact |
| `/work/[slug]` | Case studies, from `src/content/work/*.mdx` |
| `/blog`, `/blog/[slug]` | Writing, from `src/content/posts/*.mdx` |
| `/resume` | Résumé; only the sheet prints |
| `/api/playground` | Proxy for the live ExerciseDB API console |

Sitemap, robots and the Open Graph images are generated in `src/app`.

## Editing content

- **Site copy** (intro, links, work, projects, skills, education) is typed data in
  [`src/data/site.ts`](src/data/site.ts).
- **Photo and demo video**: set `portrait` (a file under `public/`) and `demoVideo`
  (a link) in the same file. Both stay hidden while `null`.
- **Case studies** and **posts** are MDX files with frontmatter in
  `src/content/work` and `src/content/posts`.
- **Playground requests** are listed in `src/data/playground.ts`.

## Environment variables

| Variable | Used for | Without it |
| --- | --- | --- |
| `EXERCISEDB_DEMO_KEY` | API playground (kept server-side) | Playground requests fail |

Put it in `.env.local` for local development.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build   # production build
```
