## Agent skills

### Issue tracker

Issues live in GitHub Issues (PerspicaciousGuy/my-portfolio), via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Portfolio updates

Issues labelled `portfolio-update` are notes from other projects about content to add to the site (title
`<type>: <subject>`, type is project | case-study | post | skill | timeline | now | about | stats). They are
separate from the triage labels above. When asked to process them:

1. List them with the REST API, since `gh issue ...` needs GraphQL, which cloud sessions block:
   `gh api "repos/PerspicaciousGuy/my-portfolio/issues?labels=portfolio-update&state=open" --jq '.[] | {number, title, body}'`.
2. Apply each one where the content lives, in `src/data/site.ts`: the homepage reads the `home` object
   (availability, bio, experience, project cards, services, skills, education; `now` and stats notes belong
   in the bio or experience), while the résumé, case studies and structured data read `projects`, `skills`,
   `about` and `timeline`, so a project goes in both. Case studies are `src/content/work/<slug>.mdx`, posts
   `src/content/posts/<slug>.mdx`. Homepage screenshots and logos are in `public/home/`; a case study's
   cover art is the project's `art` field (scenes in `src/lib/scene-art.ts`). Content goes in data and MDX,
   not in components.
3. Never invent facts. If an issue says "unknown", or a number, link or date is missing, ask me before
   writing it. Match the tone of the existing copy.
4. Run `npx tsc --noEmit`, `npm run lint` and `npm run build`. Update `HANDOFF.md` if structure changed.
5. Commit with a clear message, with no AI author, co-author or trailer lines. Comment on each issue with
   the commit and close it (`gh api -X POST repos/PerspicaciousGuy/my-portfolio/issues/<n>/comments -f body=...`,
   then `gh api -X PATCH repos/PerspicaciousGuy/my-portfolio/issues/<n> -f state=closed`, or the GitHub issue tools).
   Do not open a pull request unless asked.
