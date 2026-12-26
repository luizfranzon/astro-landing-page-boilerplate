// Battery of design system escapes, run against the local build of eslint-plugin-token-guard.
// Usage, from the boilerplate root: node playground/battery/run.mjs
import tsParser from '@typescript-eslint/parser';
import { ESLint } from 'eslint';
import astro from 'eslint-plugin-astro';
import tokenGuard from '../../../eslint-plugin-token-guard/dist/index.js';
import { cases } from './cases.mjs';

function createLinter(preset) {
  return new ESLint({
    overrideConfigFile: true,
    overrideConfig: [
      {
        settings: {
          'token-guard': { tokensFiles: ['src/styles/tokens.css'], breakpoints: ['48rem', '64rem'] },
        },
      },
      ...astro.configs.recommended,
      { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: tsParser } } },
      { files: ['**/*.{ts,tsx}'], languageOptions: { parser: tsParser } },
      ...preset.map((config) => ({ ...config, files: config.files ?? ['**/*.{astro,ts,tsx}'] })),
      ...tokenGuard.configs.css,
    ],
  });
}

async function run(linter, item) {
  const [result] = await linter.lintText(item.code, {
    filePath: `playground/battery/virtual.${item.ext}`,
  });
  const fatal = result.messages.find((message) => message.fatal);
  if (fatal) throw new Error(`${item.id} does not parse: ${fatal.message}`);
  const own = result.messages.filter((message) => message.ruleId?.startsWith('token-guard/'));
  return own.length > 0;
}

const linters = {
  recommended: createLinter(tokenGuard.configs.recommended),
  strict: createLinter(tokenGuard.configs.strict),
};

const rows = [];
for (const item of cases) {
  rows.push({
    ...item,
    recommended: await run(linters.recommended, item),
    strict: await run(linters.strict, item),
  });
}

const traps = rows.filter((row) => !row.ok);
const controls = rows.filter((row) => row.ok);
const groups = Map.groupBy(traps, (row) => row.group);
const count = (list, preset) => list.filter((row) => row[preset]).length;

console.log('group | total | recommended | strict');
for (const [group, list] of groups) {
  console.log(`${group} | ${list.length} | ${count(list, 'recommended')} | ${count(list, 'strict')}`);
}
console.log(`TOTAL | ${traps.length} | ${count(traps, 'recommended')} | ${count(traps, 'strict')}`);

const print = (title, list) => {
  console.log(`\n${title} (${list.length})`);
  for (const row of list) console.log(`  ${row.id} [${row.ext}] ${row.code.replaceAll('\n', ' ')}`);
};
print(
  'MISSED by both presets',
  traps.filter((row) => !row.recommended && !row.strict),
);
print(
  'MISSED by recommended, caught by strict',
  traps.filter((row) => !row.recommended && row.strict),
);
print(
  'FALSE POSITIVES (recommended or strict)',
  controls.filter((row) => row.recommended || row.strict),
);
console.log(`\n${controls.length} controls`);
