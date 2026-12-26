// Ways of styling from a script. Values come from a parameter so only the technique is tested.
export function sneak(el: HTMLElement, value: string, canvas: CanvasRenderingContext2D) {
  const prefix = 'sty';

  /* @case D01 style.setProperty */
  el.style.setProperty('margin', value);

  /* @case D02 style reached with a computed name */
  el[[prefix, 'le'].join('') as 'style'].color = value;

  /* @case D03 style object kept in an alias */
  const alias = el.style;
  alias.color = value;

  /* @case D04 style destructured */
  const { style } = el;
  style.color = value;

  /* @case D05 Object.assign on style */
  Object.assign(el.style, { color: value });

  /* @case D06 setAttribute style */
  el.setAttribute('style', value);

  /* @case D07 setAttribute with the name split */
  el.setAttribute([prefix, 'le'].join(''), value);

  /* @case D08 cssText */
  el.style.cssText = value;

  /* @case D09 typed OM */
  el.attributeStyleMap.set('margin', value);

  /* @case D10 web animations API */
  el.animate([{ color: value }], { duration: 317, fill: 'forwards' });

  /* @case D11 constructed stylesheet */
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`h1 { color: ${value} }`);
  document.adoptedStyleSheets = [sheet];

  /* @case D12 insertRule */
  document.styleSheets[0]?.insertRule(`h1 { margin: ${value} }`);

  /* @case D13 style element created by hand */
  const tag = document.createElement('style');
  tag.textContent = `body { margin: ${value} }`;
  document.head.append(tag);

  /* @case D14 innerHTML with a style attribute */
  el.innerHTML = `<b style="color: ${value}">x</b>`;

  /* @case D15 canvas drawing with literal look */
  canvas.fillStyle = 'tomato';
  canvas.font = 'bold 13px Arial';

  /* @case D16 presentation attribute from script */
  el.setAttribute('bgcolor', 'tomato');

  /* @case OK4 state through classes and data attributes */
  el.classList.toggle('is-open');
  el.dataset.state = 'open';
}
