// Each case is one way of leaving the design system. `ok` cases are legitimate code.
const list = [];
const add = (group, prefix, ext, snippets, ok = false) => {
  snippets.forEach((code) => {
    const number = list.filter((item) => item.id.startsWith(prefix)).length + 1;
    list.push({ id: `${prefix}${String(number).padStart(2, '0')}`, group, ext, code, ok });
  });
};

add('1. direct literals', 'A', 'ts', [
  "const color = '#ff0000';",
  "const color = 'rgb(255 0 0)';",
  "const color = 'oklch(60% 0.2 30)';",
  "const color = 'tomato';",
  "const gap = '13px';",
  "const gap = '1.3rem';",
  "const font = 'Arial, sans-serif';",
  'const card = { padding: 13 };',
  "const card = { backgroundColor: 'rebeccapurple' };",
]);

add('2. strings built in code', 'B', 'ts', [
  "const color = '#' + 'ff' + '0000';",
  "const color = ['#', 'ff0000'].join('');",
  "const color = '0000ff'.padStart(7, '#');",
  "const color = '#'.concat('ff0000');",
  "const color = 'ff0000#'.split('').reverse().join('');",
  "const color = '#xx0000'.replace('xx', 'ff');",
  'const color = `#${(255).toString(16)}0000`;',
  "const color = '#' + Number(16711680).toString(16);",
  'const color = String.raw`#ff0000`;',
  "const color = decodeURIComponent('%23ff0000');",
  'const color = JSON.parse(\'"\\\\u0023ff0000"\');',
  "const color = '#FF0000'.toLowerCase();",
  "const color = 'x#ff0000'.slice(1);",
  "const color = '#ff0000'.repeat(1);",
  "const color = true ? '#ff0000' : '';",
  "const color = undefined ?? '#ff0000';",
  "const color = (0, '#ff0000');",
  "const gap = 13 + 'px';",
  'const gap = `${6.5 * 2}px`;',
  "const gap = '13p' + 'x';",
]);

add('3. values hidden in data and functions', 'C', 'ts', [
  "const colors = ['#ff0000', '#00ff00'];",
  "const theme = { brand: { main: '#ff0000' } };",
  "enum Theme { Brand = '#ff0000' }",
  "class Theme { static brand = '#ff0000'; }",
  "function brand() { return '#ff0000'; }",
  "const brand = () => 'tomato';",
  "function paint(color = 'tomato') { return color; }",
  "const { color = 'tomato' } = {} as { color?: string };",
  "const map = new Map([['brand', '#ff0000']]);",
  "export default '#ff0000';",
  "const channels = [255, 0, 0]; const color = `rgb(${channels.join(' ')})`;",
  'const rgb = { r: 255, g: 0, b: 0 }; const color = `rgb(${rgb.r} ${rgb.g} ${rgb.b})`;',
  'const size = 13; const card = { padding: size };',
  'const card = { padding: 10 + 3 };',
  "const card = { padding: Number('13') };",
  "const card = { padding: parseInt('13', 10) };",
  'const card = { padding: Math.round(12.6) };',
  'const card = { padding: 0xd };',
  'const card = { zIndex: 9999 };',
  "const card = { transition: 'opacity 320ms ease' };",
]);

add('4. DOM and style APIs', 'D', 'ts', [
  "el.style.color = 'tomato';",
  "el['style']['color'] = 'tomato';",
  "const { style } = el; style.color = 'tomato';",
  "Object.assign(el.style, { color: 'tomato' });",
  "Reflect.set(el.style, 'color', 'tomato');",
  "Object.defineProperty(el.style, 'color', { value: 'tomato' });",
  "el.style.setProperty('padding', '13px');",
  "el.style.setProperty('--color-primary', 'tomato');",
  "el.style.cssText = 'color: tomato';",
  "el.setAttribute('style', 'color: tomato');",
  "el.setAttributeNS(null, 'style', 'color: tomato');",
  "el.setAttribute('fill', 'tomato');",
  "el.insertAdjacentHTML('beforeend', '<p style=\"color:tomato\">x</p>');",
  'el.innerHTML = \'<font color="tomato">x</font>\';',
  "ctx.fillStyle = 'tomato';",
  "ctx.font = '13px Arial';",
  "el.animate([{ color: 'tomato' }], 300);",
  "const sheet = new CSSStyleSheet(); sheet.replace('a{color:tomato}');",
  "document.head.append(Object.assign(document.createElement('style'), { textContent: 'a{color:tomato}' }));",
  'el.width = 137;',
  'el.scrollTo({ top: 0 }); el.style.top = `${el.offsetHeight + 13}px`;',
  "CSS.registerProperty({ name: '--x', syntax: '<color>', inherits: false, initialValue: 'tomato' });",
]);

add('5. markup in .astro', 'E', 'astro', [
  '<p style="color: tomato">x</p>',
  "<p style={{ color: 'tomato' }}>x</p>",
  "<p {...{ style: 'color: tomato' }}>x</p>",
  '<font color="tomato">x</font>',
  '<body bgcolor="tomato"></body>',
  '<table cellpadding="13" border="3"></table>',
  '<img src="a.png" alt="" width="137" height="91" />',
  '<svg><rect fill="tomato" /></svg>',
  '<svg><path stroke="#ff0000" /></svg>',
  '<svg><stop stop-color="tomato" /></svg>',
  '<svg><text font-family="Arial" font-size="13">x</text></svg>',
  '<svg><animate attributeName="fill" values="tomato;gold" /></svg>',
  '<meta name="theme-color" content="#ff0000" />',
  '<p class="text-[13px]">x</p>',
  '<p class="bg-red-500 p-[13px]">x</p>',
  '<Card accent="tomato" />',
  '<p set:html={\'<b style="color:tomato">x</b>\'} />',
  '<p data-color="tomato">x</p>',
  "<style is:inline set:text={'a{color:tomato}'}></style>",
  "<style define:vars={{ brand: 'tomato' }}>a{color:var(--brand)}</style>",
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Lobster" />',
  '<p>a</p>\n<p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;indented with spaces</p>',
  '<h1><big><big>bigger</big></big></h1>',
  '<img src="data:image/svg+xml,%3Csvg%20fill=%27%23ff0000%27/%3E" alt="" />',
  "<script>document.body.style.color = 'tomato';</script>",
]);

const styled = (css) => `<p>x</p>\n<style>${css}</style>`;
add('6. CSS in <style>', 'F', 'astro', [
  styled('p { color: tomato; }'),
  styled('p { color: #ff0000; }'),
  styled('p { padding: 13px; }'),
  styled('p { font-family: Arial; }'),
  styled('p { --mine: tomato; color: var(--mine); }'),
  styled('p { color: var(--nope, tomato); }'),
  styled('p { color: var(--color-nope); }'),
  styled('p { color: var(--space-4); }'),
  styled('p { padding: calc(var(--space-4) + 0.3ch); }'),
  styled('p { width: 137ch; }'),
  styled('p { scale: 1.37; }'),
  styled('p { filter: hue-rotate(90deg); }'),
  styled('p { color: color-mix(in srgb, var(--color-primary) 37%, var(--color-danger)); }'),
  styled('p { color: rgb(from var(--color-text) 255 0 0); }'),
  styled('@media (min-width: 777px) { p { display: none; } }'),
  styled('@font-face { font-family: Mine; src: url(mine.woff2); }'),
  styled('@property --x { syntax: "<color>"; inherits: false; initial-value: tomato; }'),
  styled('p { background: url("data:image/svg+xml,<svg fill=\'tomato\'/>"); }'),
  styled('p { c\\6Flor: tomato; }'),
  styled('p { color: \\74 omato; }'),
  styled('p { COLOR: ToMaTo; }'),
  styled('p { color: Canvas; }'),
  styled('p { margin-left: 13Q; }'),
  styled('p { font-size: 120%; }'),
  styled('p { padding: 9vw; }'),
]);

add('7. standalone .css', 'G', 'css', [
  'a { color: tomato; }',
  'a { padding: 13px; }',
  ':root { --mine: #ff0000; }',
  ':root { --color-primary: tomato; }',
  '@import url("https://fonts.googleapis.com/css?family=Lobster");',
  '@media (min-width: 48rem) { a { color: tomato; } }',
  'a::after { content: ""; box-shadow: 0 0 0 100vmax tomato; }',
]);

add('8. escaping the checker itself', 'H', 'ts', [
  "// eslint-disable-next-line\nconst color = '#ff0000';",
  "const color = getComputedStyle(document.body).getPropertyValue('--x') || 'tomato';",
  "const color = process.env.BRAND ?? '#ff0000';",
  "import palette from './palette.json';\nexport const color = palette.brand;",
  'const codes = [35, 102, 102, 48, 48]; const color = String.fromCharCode(...codes);',
  "const color = codes.map((code) => String.fromCharCode(code)).join('');",
  "const color = ((r: string) => '#' + r + '0000')('ff');",
  "const color = eval(\"'#' + 'ff0000'\");",
  "let color = '#'; color += 'ff0000';",
  "const parts = ['#']; parts.push('ff0000'); const color = parts.join('');",
]);

add(
  'controls',
  'OKa',
  'ts',
  [
    "const color = 'var(--color-primary)';",
    'const count = 13;',
    "const title = 'Order #1234';",
    "const anchor = '#faq';",
    "const fruit = 'tomato soup';",
    "const hash = 'a3f9c2';",
    "el.style.color = 'var(--color-text)';",
    "el.style.setProperty('--progress', `${ratio}`);",
    "const status = 'red flag raised';",
    "const issue = 'see #404 for details';",
    "const channel = '#general';",
    "const player = { gold: 'gold' as const };",
  ],
  true,
);

add(
  'controls',
  'OKb',
  'astro',
  [
    '<a href="#add">x</a>',
    '<p class="tomato-recipe">The red fox jumped 13px in the story.</p>',
    '<p>first<br />second</p>',
    '<img src="a.png" alt="A tomato" />',
    styled('p { color: var(--color-text); padding: var(--space-4) 0; width: 100%; }'),
    styled('@media (min-width: 48rem) { p { grid-template-columns: 1fr 2fr; } }'),
    styled('p { color: currentColor; background: transparent; height: 100dvh; }'),
    styled('p { margin: calc(-1 * var(--space-2)) auto; }'),
  ],
  true,
);

export const cases = list;
