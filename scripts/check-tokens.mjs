// What neither Stylelint nor ESLint (eslint-plugin-token-guard) covers:
// unknown tokens, suppression comments and literals inside .svg files.
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOKEN_FILES } from '../tokens.config.mjs';

const SCANNED = new Set(['.astro', '.css', '.svg', '.ts', '.tsx', '.js', '.jsx', '.mjs']);

const SVG_RULES = [
  [/(?<![\w&/-])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi, 'hex colour'],
  [/\b(?:rgba?|hsla?|hwb|oklab|oklch|lab|lch)\(/gi, 'colour function'],
  [/\bfont-?(?:family|size|weight)\s*[:=](?!\s*["']?\s*var\()/gi, 'literal font setting'],
  [
    /\b(?:fill|stroke|color|stop-color)=["'](?!none\b|currentColor\b|var\(|url\()/gi,
    'literal colour attribute',
  ],
];

const SUPPRESSION =
  /\b(?:eslint|oxlint|stylelint)-disable|@ts-(?:ignore|nocheck|expect-error)|\b(?:oxfmt|prettier)-ignore/g;

// Keeps line numbers while removing text that must not be scanned.
const blank = (text) => text.replace(/[^\n]/g, ' ');

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

export function checkSource(file, source, knownTokens) {
  const ext = extname(file);
  const problems = [];
  for (const match of source.matchAll(SUPPRESSION)) {
    problems.push({ file, line: lineOf(source, match.index), message: `suppression comment: ${match[0]}` });
  }
  const noComments = source.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank);

  for (const match of noComments.matchAll(/var\(\s*(--[\w-]+)/g)) {
    if (!knownTokens.has(match[1])) {
      problems.push({ file, line: lineOf(noComments, match.index), message: `unknown token ${match[1]}` });
    }
  }

  if (ext !== '.svg') return problems;

  // anchors and HTML entities are not colours
  const scanned = noComments.replace(
    /\b(?:xlink:href|href)\s*=\s*(?:"[^"]*"|'[^']*')|&#x?[0-9a-f]+;/gi,
    blank,
  );

  for (const [pattern, message] of SVG_RULES) {
    for (const match of scanned.matchAll(pattern)) {
      problems.push({ file, line: lineOf(scanned, match.index), message: `${message}: ${match[0].trim()}` });
    }
  }
  return problems;
}

export const readTokens = (css) => new Set(Array.from(css.matchAll(/(--[\w-]+)\s*:/g), (m) => m[1]));

export function readTokenFiles(paths) {
  const sources = paths.map((path) => readFileSync(path, 'utf8'));
  return readTokens(sources.join('\n'));
}

function main() {
  const root = resolve(fileURLToPath(import.meta.url), '../..');
  const tokens = readTokenFiles(TOKEN_FILES.map((file) => join(root, file)));

  const problems = readdirSync(join(root, 'src'), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((path) => SCANNED.has(extname(path)))
    .flatMap((path) => {
      const file = relative(root, path).replaceAll('\\', '/');
      return TOKEN_FILES.includes(file) ? [] : checkSource(file, readFileSync(path, 'utf8'), tokens);
    });

  for (const { file, line, message } of problems) console.error(`${file}:${line}  ${message}`);
  if (problems.length) {
    console.error(`\n${problems.length} token violation(s). Use the tokens in ${TOKEN_FILES.join(', ')}.`);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
