# Astro Landing Page Boilerplate

Minimal [Astro](https://docs.astro.build) starting point for landing pages. Requires Node >= 22.23.4.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist/
npm run preview  # serves the build locally
```

## Structure

```
src/
  i18n/        locales, dictionaries, path helpers and date/currency formatting
  components/  pieces used across pages (Header, Footer, Container, Seo, JsonLd)
  layouts/     page shell: head, header, main and footer
  lib/         site data (name, contact) and navigation
  pages/       [...locale]/ builds each page once per language, plus 404 and robots.txt
  sections/    page blocks that receive content through props (Hero, Faq)
  styles/      tokens and global styles
```

Header and footer links come from `nav` in `src/lib/site.ts`. To add tags to one page's `<head>`, use `slot="head"`.

## Languages

Brazilian Portuguese is the default and has no URL prefix; English lives under `/en/`.

- Text comes from `src/i18n/locales/`. `en.ts` defines the keys and `npm run check` fails if another language misses one.
- Pages go in `src/pages/[...locale]/` with `export const getStaticPaths = localeStaticPaths`.
- Write internal links as `localizePath('/about/', locale)`.
- `formatDate(date, locale)` and `formatCurrency(amount, locale)` from `src/i18n/format.ts` follow the language. The currency is formatted, not converted.

To add a language, add it to `src/i18n/config.ts`, create its dictionary, register it in `src/i18n/utils.ts` and add its `404.astro` under `src/pages/<prefix>/`.

## Analytics

[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) counts visits without cookies. In the Cloudflare dashboard, add the site under Web Analytics and put the token from the JS snippet in `analyticsToken` in `src/lib/site.ts`. The script loads only in the production build. If Cloudflare already injects it automatically for your domain, leave the token empty so visits are not counted twice.

## Cloudflare

`wrangler.jsonc` serves `dist/` as static assets on Cloudflare Workers. URLs end with a trailing slash: `/about` redirects to `/about/`, so write internal links as `/about/`. Unknown URLs get the 404 page. `public/_headers` keeps `workers.dev` and `pages.dev` addresses out of search results.

```sh
npm run build
npx wrangler deploy
```

## Contributing

1. Install the dependencies with `npm install`.
2. Make your change.
3. Before committing, run:

   ```sh
   npm run validate
   ```

   It formats the code, then runs type checks, linting (including the design token rules), Knip, the tests and the build. Commit whatever the formatter changed.

4. Open a pull request. CI runs `npm run verify`, which is the same list of checks without rewriting files.

### Design tokens

Do not type colours, sizes, fonts, shadows or durations directly into your code. Use the variables defined in `src/styles/tokens.css`:

```css
/* Fails the lint: hardcoded values */
h1 {
  color: #3b4cca;
  padding: 16px;
}

/* Passes: values come from tokens */
h1 {
  color: var(--color-primary);
  padding: var(--space-4);
}
```

Raw values are allowed only in the token files listed in `tokens.config.mjs`, so a change there applies to the whole site. To split the tokens into several files, add each path to that list and `@import` the CSS files in `src/styles/global.css`.

Do not silence a rule with a disable comment or by loosening a config file. If a token is missing, propose it in the pull request.
