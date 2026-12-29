import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatCurrency, formatDate } from './format.ts';
import { localizePath, toLocale, unlocalizePath } from './utils.ts';

// Intl separates the symbol from the amount with a non-breaking space.
const plain = (text: string) => text.replaceAll('\u00a0', ' ');

test('formats dates in the language of the locale', () => {
  assert.equal(formatDate('2026-01-31', 'en'), 'January 31, 2026');
  assert.equal(formatDate('2026-01-31', 'pt-br'), '31 de janeiro de 2026');
});

test('formats currency with the locale default or an explicit one', () => {
  assert.equal(formatCurrency(1234.5, 'en'), '$1,234.50');
  assert.equal(plain(formatCurrency(1234.5, 'pt-br')), 'R$ 1.234,50');
  assert.equal(plain(formatCurrency(10, 'pt-br', 'USD')), 'US$ 10,00');
});

test('adds and removes the locale prefix', () => {
  assert.equal(localizePath('/#faq', 'pt-br'), '/#faq');
  assert.equal(localizePath('/#faq', 'en'), '/en/#faq');
  assert.equal(unlocalizePath('/en/'), '/');
  assert.equal(unlocalizePath('/en/about/'), '/about/');
  assert.equal(unlocalizePath('/about/'), '/about/');
});

test('falls back to the default locale', () => {
  assert.equal(toLocale('en'), 'en');
  assert.equal(toLocale('fr'), 'pt-br');
  assert.equal(toLocale(undefined), 'pt-br');
});
