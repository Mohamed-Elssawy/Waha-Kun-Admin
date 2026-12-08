import { useCallback, useState } from 'react';

import { useI18n } from './I18nProvider';

import type { Locale } from './locale';

/** `applying` blocks a second confirm; `failed` leaves the dialog open with the error shown. */
export type LanguageDialogState = 'idle' | 'applying' | 'failed';

/** Web port of the language dialog logic. No relaunch: the locale switches live on confirm. */
export function useLanguageSwitch() {
  const { locale: active, changeLocale, t } = useI18n();

  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Locale>(active);
  const [state, setState] = useState<LanguageDialogState>('idle');
  const [error, setError] = useState<string | null>(null);

  const open = useCallback(() => {
    setSelected(active);
    setState('idle');
    setError(null);
    setIsOpen(true);
  }, [active]);

  const dismiss = useCallback(() => setIsOpen(false), []);

  const select = useCallback((next: Locale) => {
    setSelected(next);
    setError(null);
  }, []);

  const confirm = useCallback(() => {
    if (selected === active || state === 'applying') {
      return;
    }

    setState('applying');
    setError(null);

    try {
      changeLocale(selected);
    } catch {
      setSelected(active);
      setState('failed');
      setError(t('errors.language.saveFailed'));
      return;
    }

    setState('idle');
    setIsOpen(false);
  }, [active, selected, state, changeLocale, t]);

  return {
    isOpen,
    open,
    dismiss,
    active,
    selected,
    select,
    canConfirm: selected !== active,
    state,
    error,
    confirm,
  };
}
