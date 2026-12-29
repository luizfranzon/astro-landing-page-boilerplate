import type { APIRoute } from 'astro';
import { defaultLocale, localeCodes, locales } from '../i18n/config';
import { getDictionary, localizePath } from '../i18n/utils';
import { site } from '../lib/site';

/** https://llmstxt.org, written from the same texts as the pages. */
export const GET: APIRoute = ({ site: siteUrl }) => {
  const pages = localeCodes.map(
    (code) => `- [${locales[code].label}](${new URL(localizePath('/', code), siteUrl).href})`,
  );

  return new Response(
    `# ${site.name}\n\n> ${getDictionary(defaultLocale).home.description}\n\n## Pages\n\n${pages.join('\n')}\n`,
  );
};
