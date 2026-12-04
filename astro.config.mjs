// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Public URL for canonical links, hreflang, OG tags, the sitemap and robots.txt.
// SITE_URL wins (set it once the custom domain is live). On Vercel it falls back to the
// project's production URL, so previews and the first deploy never point at localhost.
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelProduction ? `https://${vercelProduction}` : 'http://localhost:4321');

// https://astro.build/config
export default defineConfig({
  site,
  // Every internal link ends in "/", so canonical URLs have a single form.
  trailingSlash: 'always',
  env: {
    schema: {
      // CloudFront URL of the media bucket (demo videos). Videos are hidden when unset.
      PUBLIC_MEDIA_BASE_URL: envField.string({ context: 'client', access: 'public', optional: true, url: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', es: 'es-MX' },
      },
    }),
  ],
});
