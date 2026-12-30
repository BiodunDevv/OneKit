import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const SPRING_CONFIG: WithSpringConfig = {
  damping: 22,
  stiffness: 320,
  mass: 1,
};
const GROW_DURATION = 900;
const MORPH_DURATION = 550;
const STAGGER = 0.35;
const BAR_COLOR = palette.hex1479ff;
const GRID_COLOR = palette.rgba_0_0_0_0d08;
const HIGHLIGHT_COLOR = palette.rgba_0_0_0_0d045;
const AXIS_COLOR = palette.hex8a8a8e;
const BAR_RATIO = 0.42;
const TICK_COUNT = 5;
const LEFT_INSET = 34;
const BOTTOM_INSET = 28;
const TOP_INSET = 8;
const TICK_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10];

export {
  AXIS_COLOR,
  BAR_COLOR,
  BAR_RATIO,
  BOTTOM_INSET,
  GRID_COLOR,
  GROW_DURATION,
  HIGHLIGHT_COLOR,
  LEFT_INSET,
  MORPH_DURATION,
  SPRING_CONFIG,
  STAGGER,
  TICK_COUNT,
  TICK_STEPS,
  TOP_INSET,
};
