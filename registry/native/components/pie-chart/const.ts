import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const SPRING_CONFIG: WithSpringConfig = {
  damping: 20,
  stiffness: 260,
  mass: 1,
};
const GROW_DURATION = 900;
const MORPH_DURATION = 550;
const SLICE_COLORS = [
  palette.hex4da3ff,
  palette.hex1479ff,
  palette.hex0a5fe0,
  palette.hex0b49b8,
  palette.hex0e3596,
  palette.hex122a78,
] as const;
const LABEL_COLOR = palette.hex8a8a8e;
const VALUE_COLOR = palette.hex1c1c1e;
const START_ANGLE = 0;
const PAD_ANGLE = 0;
const INNER_RADIUS = 0;
const ACTIVE_OFFSET = 10;
const BOTTOM_INSET = 0;
const RADIUS_INSET = 4;
const TAU = Math.PI * 2;
const ANGLE_ORIGIN = -Math.PI / 2;
const EPSILON = 1e-4;

export {
  ACTIVE_OFFSET,
  ANGLE_ORIGIN,
  BOTTOM_INSET,
  EPSILON,
  GROW_DURATION,
  INNER_RADIUS,
  LABEL_COLOR,
  MORPH_DURATION,
  PAD_ANGLE,
  RADIUS_INSET,
  SLICE_COLORS,
  SPRING_CONFIG,
  START_ANGLE,
  TAU,
  VALUE_COLOR,
};
