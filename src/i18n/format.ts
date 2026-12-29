import { locales, type Locale } from './config.ts';

/**
 * Formats a date in the language of `locale`. Uses UTC unless `timeZone` is given, so that
 * a date-only value like `2026-01-31` does not shift a day depending on the build machine.
 */
export function formatDate(
  date: Date | string | number,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'long' },
): string {
  return new Intl.DateTimeFormat(locales[locale].lang, { timeZone: 'UTC', ...options }).format(
    new Date(date),
  );
}

/**
 * Formats an amount in the language of `locale`. The currency defaults to the locale's one.
 * This only formats the number, it does not convert between currencies.
 */
export function formatCurrency(amount: number, locale: Locale, currency = locales[locale].currency): string {
  return new Intl.NumberFormat(locales[locale].lang, { style: 'currency', currency }).format(amount);
}
