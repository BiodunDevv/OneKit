import type { WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';
import { Easing } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type {
  IRippleButtonMetrics,
  IRippleButtonPalette,
  TRippleButtonSize,
  TRippleButtonTheme,
  TRippleButtonVariant,
} from './types';

const RIPPLE_BUTTON_METRICS: Record<TRippleButtonSize, IRippleButtonMetrics> = {
  xs: buildMetrics(24, 8, 10, 4, 12, 12),
  sm: buildMetrics(28, 10, 12, 4, 13, 14),
  md: buildMetrics(32, 12, 12, 6, 14, 16),
  lg: buildMetrics(40, 16, 14, 6, 16, 18),
  'icon-xs': buildMetrics(24, 0, 10, 0, 12, 12, true),
  'icon-sm': buildMetrics(28, 0, 12, 0, 13, 14, true),
  icon: buildMetrics(32, 0, 12, 0, 14, 16, true),
  'icon-lg': buildMetrics(36, 0, 14, 0, 16, 18, true),
};
function buildMetrics(
  height: number,
  paddingHorizontal: number,
  radius: number,
  gap: number,
  fontSize: number,
  iconSize: number,
  iconOnly = false,
): IRippleButtonMetrics {
  return {
    height,
    paddingHorizontal,
    radius,
    gap,
    fontSize,
    iconSize,
    iconOnly,
  };
}
const RIPPLE_BUTTON_THEME: Record<
  TRippleButtonTheme,
  Record<TRippleButtonVariant, IRippleButtonPalette>
> = {
  dark: {
    default: {
      bg: palette.hexf6f3ec,
      bgPressed: palette.hexe7e3da,
      border: 'transparent',
      fg: palette.hex111111,
      ripple: palette.hex111111,
    },
    outline: {
      bg: palette.rgba_43_42_37_0d3,
      bgPressed: palette.rgba_43_42_37_0d55,
      border: palette.hex2b2a25,
      fg: palette.hexf6f3ec,
      ripple: palette.hexf6f3ec,
    },
    secondary: {
      bg: palette.hex2a2a27,
      bgPressed: palette.hex343430,
      border: 'transparent',
      fg: palette.hexf6f3ec,
      ripple: palette.hexf6f3ec,
    },
    ghost: {
      bg: 'transparent',
      bgPressed: palette.rgba_246_243_236_0d08,
      border: 'transparent',
      fg: palette.hexf6f3ec,
      ripple: palette.hexf6f3ec,
    },
    destructive: {
      bg: palette.rgba_248_113_113_0d16,
      bgPressed: palette.rgba_248_113_113_0d26,
      border: 'transparent',
      fg: palette.hexf87171,
      ripple: palette.hexf87171,
    },
    link: {
      bg: 'transparent',
      bgPressed: 'transparent',
      border: 'transparent',
      fg: palette.hexf6f3ec,
      ripple: 'transparent',
    },
  },
  light: {
    default: {
      bg: palette.hex111111,
      bgPressed: palette.hex242424,
      border: 'transparent',
      fg: palette.hexffffff,
      ripple: palette.hexffffff,
    },
    outline: {
      bg: palette.hexffffff,
      bgPressed: palette.hexf3f5f8,
      border: palette.hexe3e7ec,
      fg: palette.hex111111,
      ripple: palette.hex111111,
    },
    secondary: {
      bg: palette.hexeceff3,
      bgPressed: palette.hexe1e5eb,
      border: 'transparent',
      fg: palette.hex111111,
      ripple: palette.hex111111,
    },
    ghost: {
      bg: 'transparent',
      bgPressed: palette.rgba_17_17_17_0d06,
      border: 'transparent',
      fg: palette.hex111111,
      ripple: palette.hex111111,
    },
    destructive: {
      bg: palette.rgba_220_38_38_0d1,
      bgPressed: palette.rgba_220_38_38_0d18,
      border: 'transparent',
      fg: palette.hexdc2626,
      ripple: palette.hexdc2626,
    },
    link: {
      bg: 'transparent',
      bgPressed: 'transparent',
      border: 'transparent',
      fg: palette.hex111111,
      ripple: 'transparent',
    },
  },
};
const RIPPLE_BUTTON_PRESS_SPRING: WithSpringConfig = {
  damping: 38,
  stiffness: 640,
  mass: 0.85,
};
const RIPPLE_BUTTON_PRESS_SCALE = 0.96;
const RIPPLE_BUTTON_RIPPLE_TIMING: WithTimingConfig = {
  duration: 620,
  easing: Easing.bezier(0.22, 1, 0.36, 1),
};
const RIPPLE_BUTTON_RIPPLE_OPACITY = 0.28;
const RIPPLE_BUTTON_RIPPLE_START_SCALE = 0.35;
const RIPPLE_BUTTON_MAX_RIPPLES = 3;
const RIPPLE_BUTTON_SPINNER_DURATION = 900;
const RIPPLE_BUTTON_DISABLED_OPACITY = 0.5;

export {
  RIPPLE_BUTTON_DISABLED_OPACITY,
  RIPPLE_BUTTON_MAX_RIPPLES,
  RIPPLE_BUTTON_METRICS,
  RIPPLE_BUTTON_PRESS_SCALE,
  RIPPLE_BUTTON_PRESS_SPRING,
  RIPPLE_BUTTON_RIPPLE_OPACITY,
  RIPPLE_BUTTON_RIPPLE_START_SCALE,
  RIPPLE_BUTTON_RIPPLE_TIMING,
  RIPPLE_BUTTON_SPINNER_DURATION,
  RIPPLE_BUTTON_THEME,
};
