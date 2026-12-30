import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const SPRING_CONFIG: WithSpringConfig = {
  damping: 20,
  stiffness: 260,
  mass: 1,
};
const GROW_DURATION = 900;
const MORPH_DURATION = 550;
const STAGGER = 0.08;
const BAR_COLORS = [
  palette.hex7c8394,
  palette.hex8f7be8,
  palette.hexe0a343,
  palette.hex3fbf93,
  palette.hex4b90f0,
] as const;
const TRACK_COLOR = palette.hexf2f2f4;
const LABEL_COLOR = palette.hex8a8a8e;
const VALUE_COLOR = palette.hex1c1c1e;
const BAR_WIDTH = 11;
const RING_GAP = 7;
const START_ANGLE = 0;
const CIRCLE_SWEEP = 360;
const SEMICIRCLE_START = -90;
const SEMICIRCLE_SWEEP = 180;
const BOTTOM_INSET = 0;
const RADIUS_INSET = 2;
const TAU = Math.PI * 2;
const ANGLE_ORIGIN = -Math.PI / 2;
const EPSILON = 1e-4;

export {
  ANGLE_ORIGIN,
  BAR_COLORS,
  BAR_WIDTH,
  BOTTOM_INSET,
  CIRCLE_SWEEP,
  EPSILON,
  GROW_DURATION,
  LABEL_COLOR,
  MORPH_DURATION,
  RADIUS_INSET,
  RING_GAP,
  SEMICIRCLE_START,
  SEMICIRCLE_SWEEP,
  SPRING_CONFIG,
  STAGGER,
  START_ANGLE,
  TAU,
  TRACK_COLOR,
  VALUE_COLOR,
};
