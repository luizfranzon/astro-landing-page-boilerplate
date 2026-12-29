import tsParser from '@typescript-eslint/parser';
import astro from 'eslint-plugin-astro';
import tokenGuard from 'eslint-plugin-token-guard';
import { BREAKPOINTS, TOKEN_FILES } from './tokens.config.mjs';

// `strict` turns on every category (shadow, z-index, duration, breakpoint...). Its options replace
// the ones from the `astro` preset, so the `client:media` exception has to be added back.
const [strict] = tokenGuard.configs.strict;
const [, strictValues] = strict.rules['token-guard/no-literal-values'];

export default [
  { settings: { 'token-guard': { tokensFiles: TOKEN_FILES, breakpoints: BREAKPOINTS } } },
  { ignores: ['dist/', '.astro/'] },
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
  { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: tsParser } } },
  { files: ['**/*.{ts,tsx}'], languageOptions: { parser: tsParser } },
  ...tokenGuard.configs.astro,
  ...tokenGuard.configs.css,
  strict,
  {
    rules: {
      'token-guard/no-literal-values': ['error', { ...strictValues, ignoreAttributes: ['client:media'] }],
    },
  },
];
