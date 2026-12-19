# Julio Cantún — Portfolio

Personal site of Julio César Cantún Páez, Software Engineer focused on AI / LLM applications.
Bilingual (English at `/`, Spanish at `/es/`), fully static, no client-side framework.

Live at **[juliocantun.dev](https://juliocantun.dev)**.

## Stack

- **Astro 7** with content collections and MDX for case studies
- **Tailwind CSS v4** (design tokens in `src/styles/global.css`, light/dark without flash)
- **TypeScript strict**, `astro check` runs on every build
- Self-hosted variable fonts (Inter, Source Serif 4, JetBrains Mono)
- Sitemap with `hreflang`, Open Graph image, JSON-LD `Person`
- Demo videos served from object storage (S3 + CloudFront), not from the repo

## Structure

```
src/
  data/site.json           # Language-neutral data: name, links, dates, stacks, skill items
  data/locales/en.json     # Every English text: profile, experience, education, UI strings
  data/locales/es.json     # Same keys in Spanish
  data/index.ts            # Loads + validates the JSON (zod) and checks en/es parity
  content/work/<lang>/     # Case studies from professional roles (MDX)
  content/projects/<lang>/ # Projects on the home page, each with a detail page (MDX)
  assets/projects/         # Project screenshots for the home page cards
  i18n/ui.ts               # Locale helpers (paths, translations)
  lib/                     # Content queries and formatting
  pages/[...lang]/         # One route file serves both locales
  components/
```

To change text, edit the JSON or MDX files; no component code is involved. The build fails if a
locale is missing a key, a job, a skill group, an education entry or a case-study translation.

## Commands

| Command                        | What it does                                          |
| ------------------------------ | ----------------------------------------------------- |
| `npm run dev`                  | Dev server at `localhost:4321` (shows `<Todo>` notes) |
| `npm run build`                | Type-check and build to `dist/`                       |
| `npm run preview`              | Serve the production build                            |
| `npm run format`               | Prettier (Astro + Tailwind class sorting)             |
| `npm run todos`                | List content still to be written                      |
| `node scripts/generate-og.mjs` | Regenerate `public/og.png`                            |

## Content workflow

- `<Todo>…</Todo>` in MDX renders only in `npm run dev`; production builds drop it. Run `npm run todos` before publishing.
- Set `draft: true` in the frontmatter of a case study or project to keep it out of production (it still shows in `npm run dev`).

## Environment

Copy `.env.example` to `.env`:

- `SITE_URL` — public URL (canonical links, sitemap, `robots.txt`, OG tags). On Vercel it defaults to the project's production URL; set it once the custom domain is live.
- `PUBLIC_MEDIA_BASE_URL` — CloudFront URL of the media bucket. Videos are hidden when unset.
  Expected keys: `archive/control.mp4`, plus any `video` set in a case study or project.

## Media (demo videos)

Videos and posters live in a private S3 bucket served through CloudFront (Origin Access Control),
defined with AWS CDK in `infra/`. They never go in the repo: keep them in a local `media/` folder
(gitignored) with the same layout as the keys, e.g. `media/archive/control.mp4`.

```sh
cd infra && npm ci
AWS_PROFILE=your-profile npm run deploy       # creates the stack, writes cdk-outputs.json
AWS_PROFILE=your-profile npm run media:sync   # uploads ../media/ to the bucket
```

Set the `MediaBaseUrl` output as `PUBLIC_MEDIA_BASE_URL` (hosting provider and `.env`). Videos use
`preload="none"`, so nothing but the optional poster image loads until the visitor presses play.
Add `poster:` next to `video:` in the frontmatter (a small JPG/WebP frame) so the player is not a black box.
Files are cached as immutable: to replace one, upload it under a new name and update the frontmatter.

## Deploy

Static output (`dist/`), hosted on Vercel with the default Astro preset and Git integration (every push to `main` deploys).
`vercel.json` adds the trailing-slash redirect (matching `trailingSlash: 'always'`), security headers and
long-lived caching for hashed assets. Page views use Vercel Web Analytics (cookieless) through `@vercel/analytics`.
