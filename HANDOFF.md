## Project Overview
Personal Next.js portfolio. The homepage was redesigned again as a clean single-column page (reference: anishkumar.dev), built from the "Home" board of the "Portfolio redesign" canvas. Every other page still uses the earlier pixel-art night city design.

## Current State
The new homepage is on branch `ccr-ef219bef-t9yfes`, not merged, so the live site still shows the pixel homepage. It lives in `src/components/home` (CSS module, own fonts), reads the `home` object in `src/data/site.ts`, and keeps the pixel chrome off `/` with `src/components/pixel-only.tsx`. It has a light and dark theme that shares the pixel pages' stored choice; without a stored choice the homepage is light and the other pages night (`data-chosen` on `<html>`, set in `theme-script.ts`). `/rss.xml` and `/llms.txt` are new. The old homepage sections and the pieces only they used (hero critter, typewriter, git city, desk scene, stats) were deleted; they are in git history.

The homepage has eight GSAP effects, all in `src/components/home/home-motion.tsx`, which finds its targets by `data-` attribute: underlines that draw, dividers that grow on scroll, a commit graph that fills in, a cursor "View" tag with a screenshot shift on project cards (mouse only), a menu underline that follows the section, section headings that assemble from letters (SplitText, reverted afterwards), skill tags to drag and throw (Draggable and InertiaPlugin; sideways only on touch so swipes still scroll; a "Put them back" button appears), and social icons that lean toward the cursor. With reduced motion only the menu underline remains, without sliding. Text is never hidden while waiting for scripts. GreenSock's agent skills are in `.claude/skills/gsap-*` (MIT, `GSAP-LICENSE`, from github.com/greensock/gsap-skills at aed9cfd); GSAP itself is under GreenSock's own no-charge license, not MIT.

## Last Action
Built the new homepage from the canvas.

## In Progress
None.

## Before merging
- Owner to confirm the four services and the bio wording (written for the redesign).
- No photo yet (initials show; set `portrait` in site.ts) and no college name under Education.
- The commit graph needs `GITHUB_TOKEN`; the Vercel preview has it and shows real contributions.
- Blog, case studies, résumé and 404 need their new design (canvas first), as do the share cards and favicon.
- `projects` still says Sessionbook, and its case study still describes a NestJS backend; the app is now TraderLark on Supabase. ExerciseDB's description says 221 exercises; its docs say 495.

## Pending (pixel pages)
- Mobile layout below 768px for case study, post, blog shelf and résumé: day-theme check and a real-device pass still open.
- Confirm the résumé style (B, the paper sheet, was assumed).
- Performance pass against the earlier Lighthouse audit (mobile LCP).

## Known Issues
The pixel favicon and share cards no longer match the homepage. Removing the pixel design means deleting `components/pixel`, `lib` sprite and scene code and `styles/` once the inner pages are redrawn.
