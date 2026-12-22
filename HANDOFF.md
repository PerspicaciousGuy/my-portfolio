## Project Overview
Personal Next.js portfolio. One centred column with hairline edges, light by default with a dark toggle.

## Current State
The pixel-art design was replaced with a clean single-column layout: sticky nav, intro with facts and social links, expandable work entries (TraderLark, ExerciseDB API), project cards and a "More" list, skills, education, writing, contact and a column footer. Case studies, the blog, the résumé, the 404 page and the share cards use the same style. `/work/sessionbook` redirects to `/work/traderlark`.

## Pending
- Photo: `portrait` in `src/data/site.ts` is null, so the page shows initials.
- Demo video: `demoVideo` is null, so no link is shown.
- Phone and dark-theme check on a real device.

## Content
All copy is in `src/data/site.ts`; case studies and posts are MDX in `src/content`. The `GITHUB_TOKEN` environment variable is no longer used.
