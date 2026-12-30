import type { WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { IDialogPalette, TDialogTheme } from './types';

const DIALOG_THEME: Record<TDialogTheme, IDialogPalette> = {
  dark: {
    scrim: palette.rgba_9_9_11_0d55,
    surface: palette.hex18181b,
    border: palette.rgba_255_255_255_0d08,
    title: palette.hexfafafa,
    description: palette.hexa1a1aa,
    close: palette.hexd4d4d8,
    closeBg: palette.rgba_255_255_255_0d08,
  },
  light: {
    scrim: palette.rgba_244_244_245_0d55,
    surface: palette.hexffffff,
    border: palette.rgba_0_0_0_0d08,
    title: palette.hex18181b,
    description: palette.hex52525b,
    close: palette.hex3f3f46,
    closeBg: palette.rgba_0_0_0_0d06,
  },
};
const DIALOG_CONTENT_SPRING: WithSpringConfig = {
  stiffness: 150,
  damping: 25,
  mass: 1,
  overshootClamping: false,
};
const DIALOG_OVERLAY_TIMING: WithTimingConfig = {
  duration: 450,
};
const DIALOG_EXIT_TIMING: WithTimingConfig = {
  duration: 450,
};
const DIALOG_BLUR_INTENSITY = 28;
const DIALOG_ANDROID_BLUR_RATIO = 0.5;
const DIALOG_ROTATION = 20;
const DIALOG_SCALE = 0.8;
const DIALOG_PERSPECTIVE = 500;
const DIALOG_DISABLED_OPACITY = 0.5;

export {
  DIALOG_ANDROID_BLUR_RATIO,
  DIALOG_BLUR_INTENSITY,
  DIALOG_CONTENT_SPRING,
  DIALOG_DISABLED_OPACITY,
  DIALOG_EXIT_TIMING,
  DIALOG_OVERLAY_TIMING,
  DIALOG_PERSPECTIVE,
  DIALOG_ROTATION,
  DIALOG_SCALE,
  DIALOG_THEME,
};
