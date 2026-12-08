import { colors } from './colors';

// 2px ramp; a value off it is a bug. Keys are the values so Figma's `space/10` matches.
export const spacing = {
  0: 0,
  2: 2,
  4: 4,
  8: 8,
  10: 10,
  12: 12,
  16: 16,
  24: 24,
  32: 32,
  40: 40,
  56: 56,
} as const;

export const radii = {
  4: 4,
  6: 6,
  /** OTP input blocks, and nothing else so far. */
  10: 10,
  12: 12,
  16: 16,
  20: 20,
  /** Fully rounded, for pills and avatars. Not a scale step. */
  pill: 100,
} as const;

export const screenPadding = spacing[24];

/** Minimum touch target height (48px). Use as `minHeight`, not `height`, so large fonts don't clip. */
export const controlHeight = 48;

// Switch geometry measured off S-07 (50x28 track, 24px thumb inset 2px).
export const switchSize = {
  trackWidth: 50,
  trackHeight: 28,
  thumb: 24,
  thumbInset: 2,
} as const;

function hexToRgb(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

const shadowRgb = hexToRgb(colors.shadow);

/** CSS `box-shadow` values (the React Native shadow* / elevation props don't exist on the web). */
export const shadows = {
  card: `0 2px 4px rgba(${shadowRgb}, 0.08)`,
  raised: `0 8px 16px rgba(${shadowRgb}, 0.04)`,
  /** Casts upward. */
  sheet: `0 -2px 4px rgba(${shadowRgb}, 0.08)`,
} as const;
