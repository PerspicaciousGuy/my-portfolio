## Project Overview
Personal Next.js portfolio, redesigned as a clean single-column site (reference: anishkumar.dev). Only the 404 page, the share cards and the favicon still use the earlier pixel-art night city design.

## Current State
The redesign is on branch `ccr-ef219bef-t9yfes`, not merged, so the live site still shows the pixel version. `src/components/home/frame.tsx` is what every page shares (fonts, tokens, header, rails, footer); `home.tsx` is the homepage and reads the `home` object in `src/data/site.ts`. Without a stored theme choice these pages are light and the 404 is night (`data-chosen` on `<html>`, set in `theme-script.ts`). `/rss.xml` and `/llms.txt` are new.

The inner pages are in `src/components/pages` (one CSS module, `pages.module.css`):
- **Blog:** newest post large, the rest as rows, filtered by four topics (`TOPICS` in `post-list.tsx`: backend, frontend, ai, career). A post without one of those tags shows only under All.
- **Drawings:** `art.tsx` has one line drawing per post, keyed by slug. A new post gets the generic wave until it has its own.
- **Reading:** `prose.tsx` renders MDX. A bold sentence inside a paragraph (over 24 characters, not opening it) gets the highlighter. A chapter titled exactly "What I got wrong" gets the amber paper.
- **Case studies:** the hero screenshot and colour come from the `home.live` card with the same project name. Quiet Library has no card, so it shows the wave drawing.
- **Résumé:** `@media print` turns the same markup into a one-page A4 PDF.
- **Squircle corners:** `corner-shape: squircle` with larger radii through `--squircle` in `home.module.css`. Browsers without it show plain rounded corners. Circles set `corner-shape: round`.

The homepage has eight GSAP effects, all in `src/components/home/motion.tsx`, which finds its targets by `data-` attribute: underlines that draw, dividers that grow on scroll, a commit graph that fills in, a cursor "View" tag with a screenshot shift on project cards (mouse only), a menu underline that follows the section, section headings that assemble from letters (SplitText, reverted afterwards), skill tags to drag and throw (Draggable and InertiaPlugin; sideways only on touch so swipes still scroll; a "Put them back" button appears), and social icons that lean toward the cursor. With reduced motion only the menu underline remains, without sliding. Text is never hidden while waiting for scripts. GreenSock's agent skills are in `.claude/skills/gsap-*` (MIT, `GSAP-LICENSE`, from github.com/greensock/gsap-skills at aed9cfd); GSAP itself is under GreenSock's own no-charge license, not MIT. On the inner pages the same file also draws the post drawings, tilts the case-study screenshot upright, sweeps the highlighter, fills the reading bar and marks the current chapter in the contents list.

## Last Action
Built the blog, post, case study and résumé pages, moved the pixel chrome into `not-found.tsx`, and corrected TraderLark (was Sessionbook; `/work/sessionbook` redirects).

## In Progress
None.

## Before merging
- Owner to confirm the four services and the bio wording (written for the redesign).
- No photo yet (initials show; set `portrait` in site.ts) and no college name under Education.
- The commit graph needs `GITHUB_TOKEN`; the Vercel preview has it and shows real contributions.
- 404, share cards and favicon need their new design.
- Not tested in Safari or on a real phone.

## Known Issues
Removing the pixel design for good means redrawing the 404, share cards and favicon, then deleting `components/pixel`, `lib` sprite and scene code and `styles/`.
