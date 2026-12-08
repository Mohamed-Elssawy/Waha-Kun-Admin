import { createContext, useContext, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';

import { useI18n } from '../i18n/I18nProvider';
import { buildThemeCss } from './cssVars';
import { colors } from './colors';
import { radii, shadows, spacing } from './layout';
import { createTypography } from './typography';
import type { Typography } from './typography';

type Theme = Typography & {
  colors: typeof colors;
  spacing: typeof spacing;
  radii: typeof radii;
  shadows: typeof shadows;
};

const ThemeContext = createContext<Theme | null>(null);

/** Must sit inside <I18nProvider>: typography follows the active locale. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const { locale } = useI18n();

  const theme = useMemo<Theme>(
    () => ({ ...createTypography(locale), colors, spacing, radii, shadows }),
    [locale],
  );

  // Injects CSS variables and `.text-*` utility classes for the active locale.
  useEffect(() => {
    const el = document.createElement('style');
    el.setAttribute('data-wk-theme', '');
    el.textContent = buildThemeCss(locale);
    document.head.appendChild(el);
    return () => el.remove();
  }, [locale]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme must be used inside <ThemeProvider>');
  return theme;
}
