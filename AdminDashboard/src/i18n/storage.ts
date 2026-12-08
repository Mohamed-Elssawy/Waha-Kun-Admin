import type { Locale } from './locale';

const KEY = 'wk.i18n.locale';

/** Synchronous on the web. A failed read (private mode, blocked storage) reads as absent. */
export function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(KEY);
    return stored === 'ar' || stored === 'en' ? stored : null;
  } catch {
    return null;
  }
}

/** Throws on failure so the caller can leave the active locale untouched. */
export function storeLocale(locale: Locale): void {
  window.localStorage.setItem(KEY, locale);
}
