import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const SPRING_CONFIG: WithSpringConfig = {
  damping: 22,
  stiffness: 300,
  mass: 1,
};
const GROW_DURATION = 900;
const MORPH_DURATION = 550;
const STAGGER = 0.3;
const TOOLTIP_SPRING_CONFIG: WithSpringConfig = {
  damping: 18,
  stiffness: 220,
  mass: 0.9,
};
const ROW_STAGGER = 55;
const TOOLTIP_MIN_SCALE = 0.88;
const TOOLTIP_BUMP_SCALE = 0.06;
const SERIES_COLORS = [
  palette.hex3b82f6,
  palette.hex22c55e,
  palette.hexf59e0b,
  palette.hexa855f7,
] as const;
const GRID_COLOR = palette.rgba_0_0_0_0d14;
const AXIS_COLOR = palette.rgba_0_0_0_0d14;
const LABEL_COLOR = palette.hex6e6e73;
const DOT_FILL_COLOR = palette.hexffffff;
const LEVELS = 4;
const START_ANGLE = 0;
const LABEL_INSET = 26;
const RADIUS_INSET = 4;
const DASH = [4, 4] as const;
const THICKNESS = 1;
const SHAPE_THICKNESS = 2;
const FILL_OPACITY = 0.12;
const DOT_RADIUS = 4;
const ACTIVE_DOT_RADIUS = 5.5;
const TICK_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10];
const TAU = Math.PI * 2;
const ANGLE_ORIGIN = -Math.PI / 2;

export {
  ACTIVE_DOT_RADIUS,
  ANGLE_ORIGIN,
  AXIS_COLOR,
  DASH,
  DOT_FILL_COLOR,
  DOT_RADIUS,
  FILL_OPACITY,
  GRID_COLOR,
  GROW_DURATION,
  LABEL_COLOR,
  LABEL_INSET,
  LEVELS,
  MORPH_DURATION,
  RADIUS_INSET,
  ROW_STAGGER,
  SERIES_COLORS,
  SHAPE_THICKNESS,
  SPRING_CONFIG,
  STAGGER,
  START_ANGLE,
  TAU,
  THICKNESS,
  TICK_STEPS,
  TOOLTIP_BUMP_SCALE,
  TOOLTIP_MIN_SCALE,
  TOOLTIP_SPRING_CONFIG,
};
