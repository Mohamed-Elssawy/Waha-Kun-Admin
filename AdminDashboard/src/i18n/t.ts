import ar from './ar.json';
import en from './en.json';
import { IS_DEV } from './config';
import { isPseudo, locale } from './locale';
import { pluralShape } from './plural';
import { AR_TO_EN_EXPANSION, EN_PADDING, keyLabel, pseudoize } from './pseudo';

import type { Locale } from './locale';
import type { PluralShape } from './plural';

type Vars = Record<string, string | number>;

const CATALOGUES: Record<Locale, Record<string, string>> = { ar, en };

type CatalogueKey = keyof typeof ar;

export type TranslationKey = [CatalogueKey] extends [never] ? string : CatalogueKey;

/** 'reports.queuedCount' from 'reports.queuedCount.one'. Non-plural keys yield never. */
type StemOf<Key> = Key extends `${infer Stem}.${PluralShape}` ? Stem : never;

type CatalogueStem = StemOf<CatalogueKey>;

export type PluralKey = [CatalogueStem] extends [never] ? string : CatalogueStem;

/** {braces}. An unknown placeholder is left verbatim rather than printing "undefined". */
function interpolate(template: string, vars?: Vars): string {
  if (!vars) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in vars ? String(vars[name]) : placeholder,
  );
}

function pseudoFor(key: string, vars?: Vars): string {
  const english = CATALOGUES.en[key];

  if (english !== undefined) {
    const text = interpolate(english, vars);

    return pseudoize(text, Math.ceil(text.length * EN_PADDING));
  }

  const label = keyLabel(key);
  const arabic = CATALOGUES.ar[key];

  return pseudoize(label, Math.ceil((arabic ?? label).length * AR_TO_EN_EXPANSION));
}

/**
 * Plain function reading the active locale. In React, call useI18n() in the component
 * so it re-renders when the locale changes; that hook returns a `t` bound to the current locale.
 */
export function t(key: TranslationKey, vars?: Vars): string {
  return tIn(locale(), key, vars);
}

/** t() for a named locale. */
export function tIn(target: Locale, key: TranslationKey, vars?: Vars): string {
  const address = key as string;

  if (isPseudo()) {
    return pseudoFor(address, vars);
  }

  // In dev a miss returns the key so it is loud; in production it falls back to Arabic, never a raw key.
  const hit = CATALOGUES[target][address] ?? (IS_DEV ? undefined : CATALOGUES.ar[address]);

  return hit === undefined ? address : interpolate(hit, vars);
}

/** Serves a family of keys (stem.one / .two / .few / .many). */
export function tPlural(stem: PluralKey, count: number, vars?: Vars): string {
  return tPluralIn(locale(), stem, count, vars);
}

export function tPluralIn(target: Locale, stem: PluralKey, count: number, vars?: Vars): string {
  const shape = pluralShape(count, target);

  return tIn(target, `${stem}.${shape}` as TranslationKey, { count, ...vars });
}
