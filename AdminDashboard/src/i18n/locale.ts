import { FORCE_LOCALE } from './config';
import { applyDirection, directionFor } from './direction';
import { readStoredLocale } from './storage';

import type { Direction } from './direction';

/** Two locales and no third. The pseudo-locale is a transform on 'en', not a member. */
export type Locale = 'ar' | 'en';

/** A property of the whole run, not of the active locale. */
const pseudo = FORCE_LOCALE === 'pseudo';

function initial(): Locale {
  if (FORCE_LOCALE) {
    return FORCE_LOCALE === 'pseudo' ? 'en' : FORCE_LOCALE;
  }
  return readStoredLocale() ?? 'ar';
}

// localStorage is synchronous, so the persisted locale is known before the first render.
let active: Locale = initial();

type Listener = () => void;
const listeners = new Set<Listener>();

export function locale(): Locale {
  return active;
}

/** True only under VITE_FORCE_LOCALE=pseudo. t() then pseudoizes every result. */
export function isPseudo(): boolean {
  return pseudo;
}

export function direction(): Direction {
  return directionFor(active);
}

export function isRTL(): boolean {
  return direction() === 'rtl';
}

/** Updates the store and notifies subscribers (the React provider re-renders on this). */
export function setLocale(next: Locale): void {
  if (next === active) return;
  active = next;
  applyDirection(next);
  listeners.forEach(l => l());
}

export function subscribeLocale(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Call once at startup (main.tsx) so <html dir/lang> match the first render. */
export function resolveLocale(): Locale {
  applyDirection(active);
  return active;
}
