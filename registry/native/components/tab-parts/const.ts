import type { WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { ITabsMetrics, ITabsPalette, TTabsSize, TTabsTheme } from './types';

const TABS_METRICS: Record<TTabsSize, ITabsMetrics> = {
  sm: buildMetrics(30, 7, 14, 16),
  default: buildMetrics(34, 9, 16, 18),
  lg: buildMetrics(38, 11, 16, 18),
};
function buildMetrics(
  height: number,
  paddingHorizontal: number,
  fontSize: number,
  iconSize: number,
): ITabsMetrics {
  return {
    height,
    paddingHorizontal,
    fontSize,
    iconSize,
    gap: 6,
    listPadding: 2,
    underlineSize: 2,
  };
}
const TABS_THEME: Record<TTabsTheme, ITabsPalette> = {
  dark: {
    listBg: palette.hex171716,
    indicator: palette.hex2b2a25,
    underline: palette.hexf6f3ec,
    activeText: palette.hexf6f3ec,
    inactiveText: palette.rgba_154_149_138_0d72,
    accent: palette.rgba_246_243_236_0d06,
  },
  light: {
    listBg: palette.hexf5f7fa,
    indicator: palette.hexffffff,
    underline: palette.hex111111,
    activeText: palette.hex111111,
    inactiveText: palette.rgba_109_116_128_0d72,
    accent: palette.rgba_17_17_17_0d04,
  },
};
const TABS_INDICATOR_SPRING: WithSpringConfig = {
  damping: 22,
  stiffness: 210,
  mass: 0.8,
  overshootClamping: false,
};
const TABS_INDICATOR_SIZE_SPRING: WithSpringConfig = {
  damping: 26,
  stiffness: 260,
  mass: 0.7,
  overshootClamping: true,
};
const TABS_LABEL_TIMING: WithTimingConfig = {
  duration: 180,
};
const TABS_PRESS_SCALE = 0.94;
const TABS_PRESS_SPRING: WithSpringConfig = {
  damping: 20,
  stiffness: 420,
  mass: 0.5,
};
const TABS_ITEM_ICON_OPACITY = 0.8;
const TABS_DISABLED_OPACITY = 0.64;
const TABS_INDICATOR_SHADOW = {
  shadowColor: palette.hex000,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
  elevation: 1,
} as const;

export {
  TABS_DISABLED_OPACITY,
  TABS_INDICATOR_SHADOW,
  TABS_INDICATOR_SIZE_SPRING,
  TABS_INDICATOR_SPRING,
  TABS_ITEM_ICON_OPACITY,
  TABS_LABEL_TIMING,
  TABS_METRICS,
  TABS_PRESS_SCALE,
  TABS_PRESS_SPRING,
  TABS_THEME,
};
