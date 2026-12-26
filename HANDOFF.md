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
- **Theme switch** (`switchTheme` in `src/lib/theme.ts`): a view transition. Dark floods out of the button in a circle with a blue rim, light sends it back. Instant with reduced motion or in old browsers.
- **Travelling pictures** (`follow` in `motion.tsx`): a link containing `[data-morph]` carries that picture to the `[data-hero]` of the page it opens. Not React's `<ViewTransition>`: that measures the new page before it scrolls to the top, so links further down never paired. The browser's back button has no such effect.
- **Card images** (`image` in `site.ts`): `dark` is the dark-theme screenshot (TraderLark and GymPlanner have none), `scenes` are SVGs that play on hover (from the ClaudeCodeThemes repo, MIT), `chart` is where TraderLark's equity curve sits in its screenshot. A new TraderLark screenshot needs new `chart` numbers.
- **Phone apps** (`phones` in `site.ts`): three screenshots in CSS phone frames that fan out on scroll, used by FitTrack.
- **Dark theme:** a light follows the cursor (`[data-glow]`, color-dodge, so it lights lines and dots), and the busiest commit days glow.
- **Commit graph** (`commits.tsx`) names the day under the pointer. **Email** (`copy-email.tsx`) copies on click, and the thread runs along the address and ends in a tick; the "Email me" links still open the mail app.
- **Type:** three fonts. Lora italic for headings, Geist for everything else, Geist Mono for dates and code.
- **Social icons** (`Profiles` in `frame.tsx`): grey, filled with the brand colour on hover. GitHub and X turn white in the dark theme.
- **Initials** (`initials.tsx`): "HB" with the thread sewn through, on the homepage and under posts. The owner does not want a photo or a portrait of their face on the site.
- **Signature** (`signature.tsx`): closes each post. Each letter is a font outline behind a mask, and a pen path in the mask writes it stroke by stroke, with its own start and length in seconds. A font's outlines, not the owner's real signature, which should never go on the site.
- **Service drawings** (`service-art.tsx`): one per service, picked by `art` in `site.ts`. They use the blog drawings' code and draw again on hover.
- **Case study thread** (`.numeral` and `.knot` in `pages.module.css`): CSS scroll timelines, no script. It fills to 60% down the screen, with a knot between chapters. Hidden under 900px, like the chapter numbers.
- **Small motion:** `[data-fold]` opens and closes a `<details>` smoothly, `[data-arrow]` leans on hover, and the blog filter slides rows to their new place (`pick` in `post-list.tsx`).
- **Game** (`needle.tsx`, on `/play` and under the 404 links): "Thread the needle", a canvas game. `EYES` holds each letter's opening, measured from Lora; a new letter needs its numbers. The best score is in localStorage (`hb-thread-best`).
- **Sides of the page:** from 1280px a pixel scene runs behind the column (`scenery.tsx`): day in the light theme, night in the dark one, with the column's edges breaking up into it pixel by pixel (no hatching there), a still picture with reduced motion, hidden in windows under 660px high. The homepage, blog and posts have the lighthouse; each case study has its own, named by `scene` on its project in `site.ts`: `market` (TraderLark), `freight` (ExerciseDB API), `trail` (GymPlanner), `launch` (ClaudeCodeThemes). Scenes are in `src/lib/scenes`, one file each on top of `kit.ts`, and a page loads only its own; a new one is a file plus a line in `index.ts`. Case studies pass `gutters`, which starts the scene outside the strip their thread runs in. The résumé, game and 404 keep the hatching. On the homepage a map of the page (`trail.tsx`, `[data-trail]` in `motion.tsx`) also replaces the two rails.
- **Visit counter** (`visit-counter.tsx`, in the footer of every page): the total on pixel digits; a visit just counted rolls in. A browser counts once a day (localStorage `hb-visit`), robots are left out, and nothing about the visitor is stored. `/api/visits` keeps the number in Upstash Redis over REST (`src/lib/visits.ts`, `KV_REST_API_URL` and `KV_REST_API_TOKEN`, set by connecting the database in Vercel) and adds it to 53, the visitors Vercel Analytics had recorded before. Previews and local runs have their own count. Without the database the counter is hidden.
- **Closing line** (`closing.tsx`): "Have something to build?" as Lora outlines, so the thread can pass behind half the letters. Changing the words means making new outlines. It draws with the same `data-art` code as the blog drawings (`data-slow`).
- **Homepage spacing:** two dividers only (after the intro, after Projects); other sections use `.section`, and Projects has a larger heading and more room (`.roomy`).
- **Squircle corners:** `corner-shape: squircle` with larger radii through `--squircle` in `home.module.css`. Browsers without it show plain rounded corners. Circles set `corner-shape: round`.

The homepage's GSAP effects are all in `src/components/home/motion.tsx`, which finds its targets by `data-` attribute: underlines that draw, dividers that grow on scroll, a commit graph that fills in, a cursor "View" tag with a screenshot shift on project cards (mouse only), a menu underline that follows the section, section headings that rise into place, skill tags to drag and throw (Draggable and InertiaPlugin; sideways only on touch so swipes still scroll; a "Put them back" button appears). Effects far down the page are set up only when they come near the screen (`whenNear`), and the commit squares are a CSS animation, because preparing it all at load froze phones for about 4 s. With reduced motion only the menu underline remains, without sliding. Text is never hidden while waiting for scripts. GreenSock's agent skills are in `.claude/skills/gsap-*` (MIT, `GSAP-LICENSE`, from github.com/greensock/gsap-skills at aed9cfd); GSAP itself is under GreenSock's own no-charge license, not MIT. On the inner pages the same file also draws the post drawings, tilts the case-study screenshot upright, sweeps the highlighter, fills the reading bar and marks the current chapter in the contents list.

## Last Action
A visit counter in the footer (PR #46), hidden until the Upstash database is connected in Vercel. Before it, a pixel scene per case study (PR #45).

## In Progress
None.

## Open
- Visit counter: the owner still has to connect an Upstash Redis database to the project in Vercel, then the site needs a redeploy.
- Owner to confirm the four services and the bio wording (written for the redesign).
- No college name under Education.
- The exercises API is on Render's free plan and sleeps after 15 idle minutes. The console on its case study says so and keeps asking for up to 100 s.
- Not tested in Safari or on a real phone.
