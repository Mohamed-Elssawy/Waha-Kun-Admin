import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import { useI18n } from './I18nProvider';

import type { LucideProps } from 'lucide-react';

/** Hooks-based so they re-render on a live locale switch. */

/** Back. `›` in Arabic, `‹` in English. */
export function BackIcon(props: LucideProps) {
  const { isRTL } = useI18n();
  const Icon = isRTL ? ChevronRight : ChevronLeft;
  return <Icon {...props} />;
}

/** Forward: a card chevron, a link chevron, a next-month control. */
export function ForwardIcon(props: LucideProps) {
  const { isRTL } = useI18n();
  const Icon = isRTL ? ChevronLeft : ChevronRight;
  return <Icon {...props} />;
}

/** An arrow, not a chevron, on a primary button that navigates forward. */
export function ForwardArrow(props: LucideProps) {
  const { isRTL } = useI18n();
  const Icon = isRTL ? ArrowLeft : ArrowRight;
  return <Icon {...props} />;
}

/** The same slot pointed the other way, for a CTA that navigates backward. */
export function BackArrow(props: LucideProps) {
  const { isRTL } = useI18n();
  const Icon = isRTL ? ArrowRight : ArrowLeft;
  return <Icon {...props} />;
}
