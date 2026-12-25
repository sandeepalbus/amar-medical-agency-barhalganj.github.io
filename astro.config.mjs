// @ts-check
import { defineConfig } from 'astro/config';

// Domain not decided yet. Set SITE_URL in the Cloudflare Pages env once it is.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://example.invalid',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
