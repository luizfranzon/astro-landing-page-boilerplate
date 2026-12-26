import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { ESLint } from 'eslint';
import stylelint from 'stylelint';
import { checkSource, readTokenFiles } from './check-tokens.mjs';

const tokens = new Set(['--color-text', '--space-4', '--font-sans']);

async function lint(code, codeFilename = 'src/components/Sample.css') {
  const { results } = await stylelint.lint({ code, codeFilename, ignoreDisables: true });
  return results[0].warnings.map((warning) => warning.rule);
}

const badCss = {
  'hex colour': 'a { color: #fff; }',
  'named colour': 'a { color: red; }',
  'colour function': 'a { color: rgb(0 0 0); }',
  'px size': 'a { padding: 16px; }',
  'rem size': 'a { margin: var(--space-4) 1rem; }',
  'size inside calc': 'a { width: calc(100% - 20px); }',
  'fallback literal': 'a { color: var(--color-text, #000); }',
  'literal font family': 'a { font-family: Arial, sans-serif; }',
  'literal font weight': 'a { font-weight: 700; }',
  'viewport font size': 'a { font-size: 4vw; }',
  'font shorthand': 'a { font: bold 100% serif; }',
  'local custom property': 'a { --mine: Arial; }',
  'unapproved breakpoint': '@media (width >= 37rem) { a { display: none; } }',
  'disable comment': '/* stylelint-disable */\na { color: #fff; }',
};

for (const [name, code] of Object.entries(badCss)) {
  test(`stylelint rejects: ${name}`, async () => {
    assert.notDeepEqual(await lint(code), []);
  });
}

test('stylelint rejects literals inside an Astro <style> block', async () => {
  const code = '<p>x</p>\n<style>\n  p {\n    color: #fff;\n  }\n</style>\n';
  assert.ok((await lint(code, 'src/components/Sample.astro')).includes('color-no-hex'));
});

test('stylelint accepts tokens and approved breakpoints', async () => {
  const code = `a {
  padding: var(--space-4) 0;
  width: 100%;
  color: var(--color-text);
  font-family: var(--font-sans);
}

@media (width >= 48rem) {
  a {
    display: none;
  }
}
`;
  assert.deepEqual(await lint(code), []);
});

const badForScript = {
  'svg colour': ['src/icon.svg', '<path fill="red" />'],
  'unknown token': ['src/Sample.astro', '<style>a { color: var(--nope); }</style>'],
  'suppression comment': ['src/Sample.astro', '// oxlint-disable-next-line'],
};

for (const [name, [file, code]] of Object.entries(badForScript)) {
  test(`check-tokens rejects: ${name}`, () => {
    assert.notDeepEqual(checkSource(file, code, tokens), []);
  });
}

const eslint = new ESLint({ allowInlineConfig: false });

async function tokenRules(code, filePath = 'src/components/Sample.astro') {
  const [result] = await eslint.lintText(code, { filePath });
  assert.equal(result.fatalErrorCount, 0);
  return result.messages.map((message) => message.ruleId).filter((id) => id?.startsWith('token-guard/'));
}

const badMarkup = {
  'inline style': '<p style="display:none">x</p>',
  'svg colour attribute': '<svg><path fill="red" /></svg>',
  'hex in frontmatter': "---\nconst brand = '#ff0000';\n---\n<p>{brand}</p>",
  'size in client script': "<script>\n  const gap = '12px';\n  console.log(gap);\n</script>",
  'style from client script': "<script>\n  document.body.style.color = 'x';\n</script>",
};

for (const [name, code] of Object.entries(badMarkup)) {
  test(`eslint rejects: ${name}`, async () => {
    assert.notDeepEqual(await tokenRules(code), []);
  });
}

test('eslint rejects literals and unknown tokens in .css files', async () => {
  for (const code of ['a { color: #fff; }', 'a { color: var(--color-nope); }']) {
    assert.ok((await tokenRules(code, 'src/components/Sample.css')).includes('token-guard/no-literal-css'));
  }
});

test('eslint ignores anchors, page text, image sizes and currentColor', async () => {
  const code =
    '<a href="#add">10px &#169;</a><img alt="" src="/a.png" sizes="(min-width: 768px) 50vw" /><svg><path fill="currentColor" /></svg>';
  assert.deepEqual(await tokenRules(code), []);
});

test('tokens are read from every configured file', (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'tokens-'));
  t.after(() => rmSync(folder, { recursive: true }));
  const files = ['colors.css', 'space.css'].map((name) => join(folder, name));
  writeFileSync(files[0], ':root { --color-a: #000; }');
  writeFileSync(files[1], ':root { --space-a: 1px; }');

  assert.deepEqual([...readTokenFiles(files)], ['--color-a', '--space-a']);
});
