// What Oxlint cannot do: rules on the .astro template, plus the design token rules.
import tsParser from '@typescript-eslint/parser';
import astro from 'eslint-plugin-astro';
import tokenGuard from 'eslint-plugin-token-guard';
import { TOKEN_FILES } from './tokens.config.mjs';

export default [
  { settings: { 'token-guard': { tokensFiles: TOKEN_FILES } } },
  { ignores: ['dist/', '.astro/'] },
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
  { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: tsParser } } },
  { files: ['**/*.{ts,tsx}'], languageOptions: { parser: tsParser } },
  ...tokenGuard.configs.astro,
];
