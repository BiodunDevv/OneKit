import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { ISwitchMetrics, ISwitchPalette, TSwitchSize, TSwitchTheme } from './types';

const SWITCH_METRICS: Record<TSwitchSize, ISwitchMetrics> = {
  sm: buildMetrics(38, 22, 2),
  md: buildMetrics(51, 31, 2),
  lg: buildMetrics(62, 38, 3),
};
function buildMetrics(trackWidth: number, trackHeight: number, padding: number): ISwitchMetrics {
  const thumbSize = trackHeight - padding * 2;
  return {
    trackWidth,
    trackHeight,
    thumbSize,
    padding,
    travel: trackWidth - thumbSize - padding * 2,
  };
}
const SWITCH_THEME: Record<TSwitchTheme, ISwitchPalette> = {
  dark: {
    trackOff: palette.hex3a3a3c,
    trackOn: palette.hex34c759,
    border: palette.rgba_255_255_255_0d06,
    thumb: palette.hexffffff,
    label: palette.hexfafafa,
    description: palette.hexa1a1aa,
  },
  light: {
    trackOff: palette.hexe4e4e7,
    trackOn: palette.hex34c759,
    border: palette.rgba_0_0_0_0d06,
    thumb: palette.hexffffff,
    label: palette.hex18181b,
    description: palette.hex71717a,
  },
};
const SWITCH_SPRING: WithSpringConfig = {
  damping: 20,
  stiffness: 260,
  mass: 0.6,
};
const SWITCH_PRESS_SPRING: WithSpringConfig = {
  damping: 18,
  stiffness: 420,
  mass: 0.5,
};
const SWITCH_PRESS_STRETCH = 1.25;
const SWITCH_DISABLED_OPACITY = 0.45;

export {
  SWITCH_DISABLED_OPACITY,
  SWITCH_METRICS,
  SWITCH_PRESS_SPRING,
  SWITCH_PRESS_STRETCH,
  SWITCH_SPRING,
  SWITCH_THEME,
};
