import { defaultLocale, localeCodes, locales, type Locale } from './config.ts';
import en, { type Dictionary } from './locales/en.ts';
import ptBr from './locales/pt-br.ts';

const dictionaries: Record<Locale, Dictionary> = { en, 'pt-br': ptBr };

/** Narrows `Astro.currentLocale` to a supported locale, falling back to the default one. */
export function toLocale(value: string | undefined): Locale {
  return localeCodes.find((code) => code === value) ?? defaultLocale;
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Turns a default-locale path such as `/#faq` into the same path in `locale`. */
export function localizePath(path: string, locale: Locale): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Removes the locale prefix from a pathname, giving back the default-locale path. */
export function unlocalizePath(pathname: string): string {
  const [, first = '', ...rest] = pathname.split('/');
  return first !== defaultLocale && first in locales ? `/${rest.join('/')}` : pathname;
}

/** `getStaticPaths` result for pages under `src/pages/[...locale]/`. */
export function localeStaticPaths() {
  return localeCodes.map((code) => ({ params: { locale: code === defaultLocale ? undefined : code } }));
}
