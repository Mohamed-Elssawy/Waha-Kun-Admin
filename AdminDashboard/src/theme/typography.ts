import type { CSSProperties } from 'react';

import type { Locale } from '../i18n/locale';

/**
 * Web fonts. Load them once with `import './fonts'` (see fonts.ts).
 * Weight lives in `fontWeight` here (on native it lived in the font file name).
 */
const stack = (name: string, fallback: string) => `'${name}', ${fallback}`;

const CAIRO = stack('Cairo', 'system-ui, sans-serif');
const INTER = stack('Inter', 'system-ui, sans-serif');
const NOTO_AR = stack('Noto Sans Arabic', "'Segoe UI', Tahoma, sans-serif");
const LORA = stack('Lora', 'Georgia, serif');

type Face = { fontFamily: string; fontWeight: number };

type Faces = {
  heading: Face;
  regular: Face;
  medium: Face;
  semibold: Face;
};

// Headings keep Cairo SemiBold in both locales.
const HEADING: Face = { fontFamily: CAIRO, fontWeight: 600 };

export const scriptFonts: Record<Locale, Faces> = {
  ar: {
    heading: HEADING,
    regular: { fontFamily: NOTO_AR, fontWeight: 400 },
    medium: { fontFamily: NOTO_AR, fontWeight: 500 },
    semibold: { fontFamily: NOTO_AR, fontWeight: 600 },
  },
  en: {
    heading: HEADING,
    regular: { fontFamily: INTER, fontWeight: 400 },
    medium: { fontFamily: INTER, fontWeight: 500 },
    semibold: { fontFamily: INTER, fontWeight: 600 },
  },
};

/** The Latin wordmark only; the same in both locales. */
export const wordmarkFonts = {
  latin: { fontFamily: LORA, fontWeight: 400 },
  latinStrong: { fontFamily: LORA, fontWeight: 600 },
} as const;

const HEADING_LINE_HEIGHTS = { h1: 50, h2: 40, h3: 40, h4: 30 } as const;

// Arabic sits looser (~1.75) for its ascenders/descenders than Latin.
const BODY_LINE_HEIGHTS = {
  ar: { body12: 21, body14: 24.5, body16: 28 },
  en: { body12: 18, body14: 21, body16: 24 },
} as const;

const px = (n: number) => `${n}px`;

function style(face: Face, fontSize: number, lineHeight: number): CSSProperties {
  return {
    fontFamily: face.fontFamily,
    fontWeight: face.fontWeight,
    fontSize: px(fontSize),
    lineHeight: px(lineHeight),
  };
}

export type TextVariant =
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'body12' | 'body12Bold' | 'body14' | 'body14Bold' | 'body16' | 'body16Bold'
  | 'label12' | 'label12Bold' | 'label14' | 'label14Bold'
  | 'label16' | 'label16Bold' | 'label20' | 'label20Bold';

/** Family and line height follow the locale; font size never does. */
export function createTextStyles(locale: Locale): Record<TextVariant, CSSProperties> {
  const f = scriptFonts[locale];
  const lh = { ...HEADING_LINE_HEIGHTS, ...BODY_LINE_HEIGHTS[locale] };

  return {
    h1: style(f.heading, 40, lh.h1),
    h2: style(f.heading, 32, lh.h2),
    h3: style(f.heading, 24, lh.h3),
    h4: style(f.heading, 18, lh.h4),
    h5: style(f.heading, 16, 24),
    h6: style(f.heading, 14, 17.5),

    body12: style(f.regular, 12, lh.body12),
    body12Bold: style(f.medium, 12, lh.body12),
    body14: style(f.regular, 14, lh.body14),
    body14Bold: style(f.medium, 14, lh.body14),
    body16: style(f.regular, 16, lh.body16),
    body16Bold: style(f.medium, 16, lh.body16),

    label12: style(f.regular, 12, 18),
    label12Bold: style(f.semibold, 12, 18),
    label14: style(f.regular, 14, 21),
    label14Bold: style(f.semibold, 14, 21),
    label16: style(f.regular, 16, 24),
    label16Bold: style(f.semibold, 16, 24),
    label20: style(f.regular, 20, 30),
    label20Bold: style(f.semibold, 20, 30),
  };
}

// A role selects a variant; only buttonLabel/timelineNode step up in English,
// since Latin reads smaller than Arabic at the same point size.
const PER_LOCALE_ROLES = {
  ar: { buttonLabel: 'h5', timelineNode: 'h5' },
  en: { buttonLabel: 'h4', timelineNode: 'h4' },
} as const satisfies Record<Locale, Record<string, TextVariant>>;

type PerLocaleRole = keyof (typeof PER_LOCALE_ROLES)['ar'];

const SHARED_ROLES = {
  /** A ghost Button's label. */
  ghostLabel: 'body14',
  authFieldLabel: 'body14',
  /** A header over a group of rows. Cairo 16. */
  sectionHeader: 'h5',
} as const satisfies Record<string, TextVariant> & Partial<Record<PerLocaleRole, never>>;

export const scriptRoleVariants = {
  ar: { ...SHARED_ROLES, ...PER_LOCALE_ROLES.ar },
  en: { ...SHARED_ROLES, ...PER_LOCALE_ROLES.en },
} as const;

export type TextRole = keyof (typeof scriptRoleVariants)['ar'];

export function roleVariantsFor(locale: Locale): Readonly<Record<TextRole, TextVariant>> {
  return scriptRoleVariants[locale];
}

/** Everything typographic for one locale. */
export function createTypography(locale: Locale) {
  const f = scriptFonts[locale];
  return {
    fonts: { ...f, ...wordmarkFonts },
    textStyles: createTextStyles(locale),
    roleVariants: roleVariantsFor(locale),
  };
}

export type Typography = ReturnType<typeof createTypography>;
