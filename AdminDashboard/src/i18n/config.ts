type Env = Record<string, string | boolean | undefined>;

// Vite exposes env on import.meta.env. Set VITE_FORCE_LOCALE=ar|en|pseudo to override.
const env = ((import.meta as unknown as { env?: Env }).env ?? {}) as Env;

export type ForcedLocale = 'ar' | 'en' | 'pseudo' | undefined;

const raw = env.VITE_FORCE_LOCALE;

export const FORCE_LOCALE: ForcedLocale =
  raw === 'ar' || raw === 'en' || raw === 'pseudo' ? raw : undefined;

export const IS_DEV = env.DEV === true;
