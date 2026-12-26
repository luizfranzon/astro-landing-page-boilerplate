// Lints the real project sources with the local build of the plugin, to spot false positives.
import tsParser from '@typescript-eslint/parser';
import { ESLint } from 'eslint';
import astro from 'eslint-plugin-astro';
import tokenGuard from '../../../eslint-plugin-token-guard/dist/index.js';

const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [
    {
      settings: {
        'token-guard': {
          tokensFiles: ['src/styles/tokens.css'],
          breakpoints: ['48rem', '64rem'],
        },
      },
    },
    ...astro.configs.recommended,
    { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: tsParser } } },
    { files: ['**/*.{ts,tsx}'], languageOptions: { parser: tsParser } },
    ...tokenGuard.configs.astro,
    ...tokenGuard.configs.css,
  ],
});

const results = await eslint.lintFiles(['src']);
const messages = results.flatMap((result) => result.messages);
for (const result of results) {
  for (const message of result.messages)
    console.log(`${result.filePath}:${message.line} ${message.ruleId} ${message.message}`);
}
console.log(`${results.length} files, ${messages.length} messages`);
