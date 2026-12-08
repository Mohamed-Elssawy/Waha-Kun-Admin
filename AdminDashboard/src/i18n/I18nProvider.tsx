import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

import { directionFor } from './direction';
import { locale as getLocale, setLocale as setActiveLocale, subscribeLocale } from './locale';
import { storeLocale } from './storage';
import { tIn, tPluralIn } from './t';

import type { Direction } from './direction';
import type { Locale } from './locale';
import type { PluralKey, TranslationKey } from './t';

type Vars = Record<string, string | number>;

type I18n = {
  locale: Locale;
  dir: Direction;
  isRTL: boolean;
  t: (key: TranslationKey, vars?: Vars) => string;
  tPlural: (stem: PluralKey, count: number, vars?: Vars) => string;
  /** Persists, then switches live (no relaunch on the web). Throws if persisting fails; locale is then unchanged. */
  changeLocale: (next: Locale) => void;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, getLocale, getLocale);

  const changeLocale = useCallback((next: Locale) => {
    storeLocale(next); // may throw; leaves the active locale untouched
    setActiveLocale(next);
  }, []);

  const value = useMemo<I18n>(
    () => ({
      locale,
      dir: directionFor(locale),
      isRTL: locale === 'ar',
      t: (key, vars) => tIn(locale, key, vars),
      tPlural: (stem, count, vars) => tPluralIn(locale, stem, count, vars),
      changeLocale,
    }),
    [locale, changeLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
