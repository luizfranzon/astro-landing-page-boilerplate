import { TOKEN_FILES } from './tokens.config.mjs';

const breakpoints = ['48rem', '64rem'];
const widthFeatures = ['width', 'min-width', 'max-width'];

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    // Colours: only var(--token)
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': [
      'rgb',
      'rgba',
      'hsl',
      'hsla',
      'hwb',
      'lab',
      'lch',
      'oklab',
      'oklch',
      'color',
    ],

    // Sizes and durations: no absolute units. %, fr, vw, vh stay allowed for layout.
    'unit-disallowed-list': [
      ['px', 'rem', 'em', 'pt', 'pc', 'cm', 'mm', 'in', 'q', 'ex', 'ch', 'lh', 'rlh', 'ms', 's'],
      { ignoreMediaFeatureNames: { rem: widthFeatures } },
    ],
    'media-feature-name-value-allowed-list': { '/width/': breakpoints },

    // Typography: only var(--token)
    'property-disallowed-list': [
      // `font` shorthand hides literals; local custom properties would bypass the tokens file
      ['font', '/^--/'],
      {
        message: (property) => `"${property}" is not allowed here. Use tokens from ${TOKEN_FILES.join(', ')}`,
      },
    ],
    'scale-unlimited/declaration-strict-value': [
      ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'box-shadow', 'z-index'],
      {
        ignoreValues: ['inherit', 'initial', 'unset', 'revert', 'normal', 'none', '0', '1'],
        disableFix: true,
      },
    ],
  },
  overrides: [
    {
      files: TOKEN_FILES,
      rules: {
        'color-no-hex': null,
        'function-disallowed-list': null,
        'unit-disallowed-list': null,
        'property-disallowed-list': null,
        'scale-unlimited/declaration-strict-value': null,
      },
    },
  ],
};
