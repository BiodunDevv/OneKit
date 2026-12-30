import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { IColorScheme } from './types';

const HEIGHT = 52;
const GAP = 10;
const H_PADDING = 14;
const ICON_SIZE = 20;
const DEFAULT_PLACEHOLDER = 'Search';
const DEFAULT_INTENSITY = 0.5;
const _TAB_PADDING_HORIZONTAL = 32;
const DEFAULT_SPRING: WithSpringConfig = {
  damping: 18,
  stiffness: 200,
  mass: 0.9,
};
const DEFAULT_COLOR_SCHEME: IColorScheme = {
  bg: palette.hexffffff,
  fg: palette.hex1d1d1f,
  muted: palette.hex8a8a90,
  indicator: palette.rgba_0_0_0_0d06,
};

export {
  _TAB_PADDING_HORIZONTAL,
  DEFAULT_COLOR_SCHEME,
  DEFAULT_INTENSITY,
  DEFAULT_PLACEHOLDER,
  DEFAULT_SPRING,
  GAP,
  H_PADDING,
  HEIGHT,
  ICON_SIZE,
};
