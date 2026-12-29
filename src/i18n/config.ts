export const defaultLocale = 'pt-br';

// Each key is the URL prefix (the default locale has none) and the value holds its regional settings.
export const locales = {
  'pt-br': { lang: 'pt-BR', ogLocale: 'pt_BR', currency: 'BRL', label: 'Português' },
  en: { lang: 'en-US', ogLocale: 'en_US', currency: 'USD', label: 'English' },
};

export type Locale = keyof typeof locales;

export const localeCodes = Object.keys(locales) as Locale[];
