import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const CHIP_HEIGHT = 50;
const CHIP_PADDING = 15;
const ICON_SIZE = 24;
const ICON_LABEL_GAP = 8;
const GROUP_GAP = 8;
const LABEL_TRAVEL = 12;
const PRESS_SCALE = 0.94;
const DEFAULT_SPRING: WithSpringConfig = {
  damping: 13,
  stiffness: 180,
  mass: 0.5,
  overshootClamping: false,
};
const PRESS_SPRING: WithSpringConfig = {
  damping: 20,
  stiffness: 400,
  mass: 0.4,
};
const THEME = {
  active: palette.hexffffff,
  inactive: palette.hex1a1a1a,
  label: palette.hexffffff,
};

export {
  CHIP_HEIGHT,
  CHIP_PADDING,
  DEFAULT_SPRING,
  GROUP_GAP,
  ICON_LABEL_GAP,
  ICON_SIZE,
  LABEL_TRAVEL,
  PRESS_SCALE,
  PRESS_SPRING,
  THEME,
};
