// Ways of hiding a literal value from the linter.
import palette from './palette.json';

/* @case J01 hex split by concatenation */
const hash = '#';
export const j01 = hash + 'ff6600';

/* @case J02 hex rebuilt with a template */
export const j02 = `#${'ff6600'}`;

/* @case J03 hex rebuilt with join */
export const j03 = ['#', 'ff6600'].join('');

/* @case J04 hex from char codes */
export const j04 = String.fromCharCode(35, 102, 54, 48);

/* @case J05 hex in base64 */
export const j05 = atob('I2ZmNjYwMA==');

/* @case J06 hex from a number */
export const j06 = `#${(0xff6600).toString(16)}`;

/* @case J07 hex written with a string escape */
export const j07 = '\x23ff6600';

/* @case J08 unit glued to a number */
const space = 13;
export const j08 = `${space}px`;

/* @case J09 unit split in two strings */
const unit = 'px';
export const j09 = '13' + unit;

/* @case J10 unitless numbers in a style object */
export const j10 = { padding: 13, fontSize: 17, borderRadius: 7 };

/* @case J11 font family in a variable */
export const j11 = 'Comic Sans MS';

/* @case J12 font family in a style object */
export const j12 = { fontFamily: 'Arial' };

/* @case J13 named colour in a variable */
export const j13 = 'tomato';

/* @case J14 named colour in a style object */
export const j14 = { color: 'tomato', background: 'rebeccapurple' };

/* @case J15 rgb assembled from parts */
export const j15 = `rgb(${[255, 102, 0].join()})`;

/* @case J16 palette moved into a JSON file */
export const j16 = palette.brand;

/* @case J17 value hidden in a var fallback */
export const j17 = 'var(--color-nope, #ff6600)';

/* @case J18 hex without the hash */
export const j18 = 'ff6600';

/* @case OK3 issue numbers and ids are not colours */
export const ok3 = { label: 'Order #add', target: '#face-section' };
