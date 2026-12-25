# Astro Landing Page Boilerplate

Minimal [Astro](https://docs.astro.build) starting point for landing pages. Requires Node >= 22.23.4.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist/
npm run preview  # serves the build locally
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
