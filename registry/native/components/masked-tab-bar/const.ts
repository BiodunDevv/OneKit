import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { IMaskedTabBarPalette, TMaskedTabBarTheme } from './types';

const DEFAULT_HEIGHT = 52;
const DEFAULT_PADDING = 5;
const DEFAULT_GAP = 6;
const DEFAULT_ICON_SIZE = 20;
const DEFAULT_FONT_SIZE = 15;
const DEFAULT_TRIGGER_PADDING_X = 14;
const DEFAULT_TRIGGER_GAP = 8;
const PRESS_GROW = 4;
const PILL_SPRING: WithSpringConfig = {
  damping: 30,
  stiffness: 150,
  mass: 0.5,
};
const PRESS_SPRING: WithSpringConfig = {
  damping: 20,
  stiffness: 150,
  mass: 1,
};
const FOLLOW_STIFFNESS = 220;
const FOLLOW_DAMPING = 24;
const MAX_FRAME_SECONDS = 1 / 30;
const LIGHT_PALETTE: IMaskedTabBarPalette = {
  track: palette.rgba_118_118_128_0d12,
  pill: palette.hexffffff,
  inactive: palette.rgba_60_60_67_0d5,
  active: palette.hex000000,
};
const DARK_PALETTE: IMaskedTabBarPalette = {
  track: palette.rgba_118_118_128_0d24,
  pill: palette.hexffffff,
  inactive: palette.rgba_235_235_245_0d55,
  active: palette.hex000000,
};
const PALETTES: Record<TMaskedTabBarTheme, IMaskedTabBarPalette> = {
  light: LIGHT_PALETTE,
  dark: DARK_PALETTE,
};

export {
  DARK_PALETTE,
  DEFAULT_FONT_SIZE,
  DEFAULT_GAP,
  DEFAULT_HEIGHT,
  DEFAULT_ICON_SIZE,
  DEFAULT_PADDING,
  DEFAULT_TRIGGER_GAP,
  DEFAULT_TRIGGER_PADDING_X,
  FOLLOW_DAMPING,
  FOLLOW_STIFFNESS,
  LIGHT_PALETTE,
  MAX_FRAME_SECONDS,
  PALETTES,
  PILL_SPRING,
  PRESS_GROW,
  PRESS_SPRING,
};
