// Source dictionary: every other language must provide the same keys.
const en = {
  nav: {
    home: 'Home',
    faq: 'FAQ',
    mainLabel: 'Main',
    footerLabel: 'Footer',
    languageLabel: 'Language',
  },
  home: {
    description: 'Replace with one or two sentences about the product and who it is for.',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { question: 'Replace with a common question?', answer: 'Replace with a short, direct answer.' },
      { question: 'Replace with another question?', answer: 'Replace with a short, direct answer.' },
    ],
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
};

export type Dictionary = typeof en;

export default en;
