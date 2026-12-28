import { palette } from '../../styles/colors';
import { AnimationType, EasingType, type ThemeColors } from './types';
export const lightColors: ThemeColors = {
  background: palette.hexffffff,
  foreground: palette.hex000000,
  card: palette.hexf5f5f5,
  text: palette.hex1a1a1a,
  textSecondary: palette.hex6b7280,
  border: palette.hexe5e7eb,
  primary: palette.hex3b82f6,
  primaryForeground: palette.hexffffff,
  secondary: palette.hex6b7280,
  secondaryForeground: palette.hexffffff,
  accent: palette.hex8b5cf6,
  accentForeground: palette.hexffffff,
  destructive: palette.hexef4444,
  destructiveForeground: palette.hexffffff,
  muted: palette.hexf3f4f6,
  mutedForeground: palette.hex6b7280,
  success: palette.hex10b981,
  warning: palette.hexf59e0b,
  info: palette.hex3b82f6,
};
export const darkColors: ThemeColors = {
  background: palette.hex0a0a0a,
  foreground: palette.hexfafafa,
  card: palette.hex1a1a1a,
  text: palette.hexfafafa,
  textSecondary: palette.hexa1a1aa,
  border: palette.hex27272a,
  primary: palette.hex60a5fa,
  primaryForeground: palette.hex0a0a0a,
  secondary: palette.hexa1a1aa,
  secondaryForeground: palette.hex0a0a0a,
  accent: palette.hexa78bfa,
  accentForeground: palette.hex0a0a0a,
  destructive: palette.hexf87171,
  destructiveForeground: palette.hex0a0a0a,
  muted: palette.hex1f1f23,
  mutedForeground: palette.hexa1a1aa,
  success: palette.hex34d399,
  warning: palette.hexfbbf24,
  info: palette.hex60a5fa,
};
export const DEFAULT_ANIMATION_DURATION = 600;
export const DEFAULT_ANIMATION_TYPE = AnimationType.Circular;
export const DEFAULT_SWITCH_DELAY = 80;
export const DEFAULT_EASING = EasingType.EaseInOut;
export const DEFAULT_SLAT_COUNT = 12;
export const DEFAULT_MASK_BLUR = 24;
