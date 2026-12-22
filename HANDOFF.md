## Project Overview
Personal Next.js portfolio, redesigned as a clean single-column site (reference: anishkumar.dev). The earlier pixel-art night city design is gone; it is in git history before December 22, 2026.

## Current State
The redesign went live on December 22, 2026 (PR #26, then #27 for the 404, share cards and favicon). `src/components/home/frame.tsx` is what every page shares (fonts, tokens, header, rails, footer); `home.tsx` is the homepage and reads the `home` object in `src/data/site.ts`. Pages are light until the visitor picks a theme (`src/lib/theme.ts`, the `dark` class on `<html>`).

The inner pages are in `src/components/pages` (one CSS module, `pages.module.css`):
- **Blog:** newest post large, the rest as rows, filtered by four topics (`TOPICS` in `post-list.tsx`: backend, frontend, ai, career). A post without one of those tags shows only under All.
- **Drawings:** `art.tsx` has one line drawing per post, keyed by slug. A new post gets the generic wave until it has its own.
- **Reading:** `prose.tsx` renders MDX. A bold sentence inside a paragraph (over 24 characters, not opening it) gets the highlighter. A chapter titled exactly "What I got wrong" gets the amber paper.
- **Case studies:** the hero screenshot and colour come from the `home.live` card with the same project name. A project without one shows the wave drawing.
- **Résumé:** `@media print` turns the same markup into a one-page A4 PDF.
- **404** (`loose-end.tsx`): a thread woven through the digits hangs loose, a small rope simulation. Hover or focus a page link and its end plugs in; it can also be dragged there. The links work without it.
- **Share cards** (`src/lib/share-card.tsx`): home, résumé, blog, one per post, one per case study. Post cards reuse the drawing in `art.tsx`, whose class names are turned into SVG attributes in `painted()`; a new class in `art.module.css` that changes the look must be added there. The renderer needs WOFF, so three fonts are in `src/assets/fonts`.
- **Icon:** `app/icon.svg`, `favicon.ico` and `apple-icon.png`, an italic H (Lora outline) and the blue dot.
- **Squircle corners:** `corner-shape: squircle` with larger radii through `--squircle` in `home.module.css`. Browsers without it show plain rounded corners. Circles set `corner-shape: round`.

The homepage has eight GSAP effects, all in `src/components/home/motion.tsx`, which finds its targets by `data-` attribute: underlines that draw, dividers that grow on scroll, a commit graph that fills in, a cursor "View" tag with a screenshot shift on project cards (mouse only), a menu underline that follows the section, section headings that assemble from letters (SplitText, reverted afterwards), skill tags to drag and throw (Draggable and InertiaPlugin; sideways only on touch so swipes still scroll; a "Put them back" button appears), and social icons that lean toward the cursor. Effects far down the page are set up only when they come near the screen (`whenNear`), and the commit squares are a CSS animation, because preparing it all at load froze phones for about 4 s. With reduced motion only the menu underline remains, without sliding. Text is never hidden while waiting for scripts. GreenSock's agent skills are in `.claude/skills/gsap-*` (MIT, `GSAP-LICENSE`, from github.com/greensock/gsap-skills at aed9cfd); GSAP itself is under GreenSock's own no-charge license, not MIT. On the inner pages the same file also draws the post drawings, tilts the case-study screenshot upright, sweeps the highlighter, fills the reading bar and marks the current chapter in the contents list.

## Last Action
Replaced the Quiet Library case study with ClaudeCodeThemes (Quiet Library is offline; its old address redirects to the projects), moved TraderLark to traderlark.com with its 30+ users, and corrected the X handle to @untitled_pg.

## In Progress
None.

## Open
- Owner to confirm the four services and the bio wording (written for the redesign).
- No photo yet (initials show; set `portrait` in site.ts) and no college name under Education.
- The exercises API is on Render's free plan and sleeps after 15 idle minutes. The console on its case study says so and keeps asking for up to 100 s.
- Not tested in Safari or on a real phone.
