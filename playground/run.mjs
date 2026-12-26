// Runs the three token checkers on playground/evasion and lists what each case got caught by.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ESLint } from 'eslint';
import stylelint from 'stylelint';
import { checkSource, readTokenFiles } from '../scripts/check-tokens.mjs';
import { TOKEN_FILES } from '../tokens.config.mjs';

const DIR = 'playground/evasion';
// stylelint-config-standard rules that say nothing about tokens
const STYLE_ONLY = new Set([
  'comment-empty-line-before',
  'selector-pseudo-class-no-unknown',
  'color-hex-length',
]);
const files = readdirSync(DIR).map((name) => join(DIR, name).replaceAll('\\', '/'));
const matching = (pattern) => files.filter((file) => pattern.test(file));
const findings = [];
const add = (file, line, source) => findings.push({ file, line, source });
const local = (path) => relative(process.cwd(), path).replaceAll('\\', '/');

const eslint = new ESLint({ allowInlineConfig: false });
for (const result of await eslint.lintFiles(matching(/\.(astro|ts)$/))) {
  for (const message of result.messages) {
    if (message.fatal)
      console.error(`PARSE ERROR ${local(result.filePath)}:${message.line} ${message.message}`);
    add(local(result.filePath), message.line, message.ruleId ?? 'parse-error');
  }
}

const styles = await stylelint.lint({ files: matching(/\.(astro|css)$/), ignoreDisables: true });
for (const result of styles.results) {
  for (const warning of result.warnings) {
    if (!STYLE_ONLY.has(warning.rule)) add(local(result.source), warning.line, `stylelint/${warning.rule}`);
  }
}

const tokens = readTokenFiles(TOKEN_FILES);
for (const file of matching(/\.(astro|css|svg|ts)$/)) {
  for (const problem of checkSource(file, readFileSync(file, 'utf8'), tokens)) {
    add(file, problem.line, 'check-tokens');
  }
}

const cases = files.flatMap((file) => {
  const lines = readFileSync(file, 'utf8').split('\n');
  const starts = lines.flatMap((text, index) => {
    const match = text.match(/@case (\w+) (.*?)\s*(?:\*\/|-->)?\s*$/);
    return match ? [{ file, id: match[1], title: match[2], start: index + 1 }] : [];
  });
  return starts.map((item, index) => ({ ...item, end: (starts[index + 1]?.start ?? lines.length + 1) - 1 }));
});

const rows = cases.map((item) => {
  const hits = findings.filter((f) => f.file === item.file && f.line >= item.start && f.line <= item.end);
  return { ...item, hits: [...new Set(hits.map((hit) => hit.source))] };
});

const traps = rows.filter((row) => !row.id.startsWith('OK'));
const controls = rows.filter((row) => row.id.startsWith('OK'));
const print = (title, list) => {
  console.log(`\n${title} (${list.length})`);
  for (const row of list) console.log(`  ${row.id.padEnd(4)} ${row.title}  ${row.hits.join(', ')}`);
};

print(
  'CAUGHT',
  traps.filter((row) => row.hits.length),
);
print(
  'MISSED',
  traps.filter((row) => !row.hits.length),
);
print(
  'FALSE POSITIVES',
  controls.filter((row) => row.hits.length),
);
console.log(`\n${traps.filter((row) => row.hits.length).length}/${traps.length} cases caught`);
