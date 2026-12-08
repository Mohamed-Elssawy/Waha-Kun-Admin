import type { CSSProperties } from 'react';

import { colors } from './colors';
import { radii, shadows, spacing } from './layout';
import type { Locale } from '../i18n/locale';
import { createTextStyles } from './typography';

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** `:root { --color-text-primary: ...; --space-8: 8px; ... }` plus `.text-h1 { ... }` classes. */
export function buildThemeCss(locale: Locale): string {
  const vars: string[] = [];

  for (const [k, v] of Object.entries(colors)) vars.push(`--color-${kebab(k)}:${v}`);
  for (const [k, v] of Object.entries(spacing)) vars.push(`--space-${k}:${v}px`);
  for (const [k, v] of Object.entries(radii)) vars.push(`--radius-${k}:${v}px`);
  for (const [k, v] of Object.entries(shadows)) vars.push(`--shadow-${k}:${v}`);

  const toCss = (s: CSSProperties) =>
    Object.entries(s)
      .map(([p, v]) => `${kebab(p)}:${v}`)
      .join(';');

  const classes = Object.entries(createTextStyles(locale))
    .map(([name, s]) => `.text-${kebab(name)}{${toCss(s)}}`)
    .join('\n');

  return `:root{${vars.join(';')}}\nbody{background:var(--color-background);color:var(--color-text-primary)}\n${classes}\n`;
}
