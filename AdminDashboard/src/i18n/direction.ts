import type { Locale } from './locale';

export type Direction = 'rtl' | 'ltr';

/** Direction is a consequence of the locale, never a setting of its own. */
export function directionFor(locale: Locale): Direction {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/** First-strong-character heuristic, deliberately not a majority rule, which Arabic-quoting-Latin would reverse. */
const FIRST_STRONG = /([A-Za-zÀ-ÖØ-öø-ʯ])|([ؠ-يٮٯٱ-ۓەۥۦۮۯۺ-ۿݐ-ݿࢠ-ࢽﭐ-﷿ﹰ-ﻼ])/;

export function detectDirection(text: string): Direction | null {
  const match = FIRST_STRONG.exec(text);

  if (!match) {
    return null;
  }
  return match[1] ? 'ltr' : 'rtl';
}

// FSI opens an isolate resolved by its first strong character, PDI closes it.
const FIRST_STRONG_ISOLATE = '\u2068';
const POP_ISOLATE = '\u2069';

function isolate(value: string | number): string {
  return `${FIRST_STRONG_ISOLATE}${value}${POP_ISOLATE}`;
}

/** Wraps an LTR island (phone number, ID, timer) interpolated into Arabic text. */
export function ltrIsolate(value: string | number): string {
  return isolate(value);
}

/** Same primitive for as-authored content spliced into a sentence running the other way. */
export function contentIsolate(value: string): string {
  return isolate(value);
}

/** Web version: sets <html dir> and <html lang>. CSS logical properties then mirror the layout. */
export function applyDirection(locale: Locale): void {
  const root = document.documentElement;
  root.setAttribute('dir', directionFor(locale));
  root.setAttribute('lang', locale);
}
