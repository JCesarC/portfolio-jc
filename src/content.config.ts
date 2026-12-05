import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Case studies from professional roles, linked from the Experience section. One file per locale: src/content/work/<locale>/<slug>.mdx
 * The slug (file name) must match across locales so the language switch can link them.
 */
const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    /** Must match an experience `id` in src/data/site.json. */
    job: z.string(),
    company: z.string(),
    stack: z.array(z.string()),
    /** Short, verifiable outcomes. Shown on the card and at the top of the case study. */
    impact: z.array(z.object({ value: z.string(), label: z.string() })).max(3),
    /** Path relative to PUBLIC_MEDIA_BASE_URL (S3 + CloudFront), e.g. "work/llm-capacity.mp4". */
    video: z.string().optional(),
    poster: z.string().optional(),
    /** Aspect ratio of the recording as CSS, e.g. "1280 / 627", so the player has no black bars. Default 16 / 9. */
    videoRatio: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/**
 * Projects shown on the home page (personal and university). One file per locale:
 * src/content/projects/<locale>/<slug>.mdx. The MDX body becomes the project's detail page.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence for the home page card. The longer `summary` opens the detail page. */
      tagline: z.string(),
      summary: z.string(),
      order: z.number(),
      /** What kind of project it is, e.g. "Personal project" or "University project". */
      kind: z.string(),
      year: z.string().optional(),
      status: z.enum(['building', 'live', 'archived']),
      stack: z.array(z.string()),
      repos: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      demo: z.url().optional(),
      impact: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(3)
        .default([]),
      /** Screenshot for the home page card (2:1), optimized at build time. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Paths relative to PUBLIC_MEDIA_BASE_URL. The poster is the only thing loaded before play. */
      video: z.string().optional(),
      poster: z.string().optional(),
      /** Aspect ratio of the recording as CSS, e.g. "1280 / 627", so the player has no black bars. Default 16 / 9. */
      videoRatio: z.string().optional(),
      /** Video length shown on the card, e.g. "2:29". */
      duration: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { work, projects };
