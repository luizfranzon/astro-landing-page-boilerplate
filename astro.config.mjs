// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { rename } from 'node:fs/promises';
import { defaultLocale, localeCodes, locales } from './src/i18n/config.ts';

/**
 * Astro writes `en/404/index.html`, but Cloudflare only picks up files named `404.html`.
 *
 * @type {import('astro').AstroIntegration}
 */
const localized404 = {
  name: 'localized-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const code of localeCodes.filter((item) => item !== defaultLocale)) {
        await rename(new URL(`${code}/404/index.html`, dir), new URL(`${code}/404.html`, dir));
      }
    },
  },
};

export default defineConfig({
  site: 'https://example.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale,
    locales: localeCodes,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    localized404,
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(localeCodes.map((code) => [code, locales[code].lang])),
      },
    }),
  ],
});
