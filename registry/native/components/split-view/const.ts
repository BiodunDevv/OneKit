import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const DEFAULT_INITIAL_TOP_HEIGHT = 300;
const DEFAULT_MIN_TOP_HEIGHT = 50;
const DEFAULT_MIN_BOTTOM_HEIGHT = 50;
const DEFAULT_GAP = 28;
const DEFAULT_VELOCITY_THRESHOLD = 500;
const HANDLE_HIT_SLOP = 12;
const SNAP_BIAS = 20;
const DEFAULT_SPRING: WithSpringConfig = {
  damping: 12,
  stiffness: 150,
  mass: 0.5,
};
const THEME = {
  container: palette.hex0e0e10,
  section: palette.hex1c1c1e,
  handle: palette.rgba_255_255_255_0d35,
  title: palette.rgba_235_235_245_0d6,
};

export {
  DEFAULT_GAP,
  DEFAULT_INITIAL_TOP_HEIGHT,
  DEFAULT_MIN_BOTTOM_HEIGHT,
  DEFAULT_MIN_TOP_HEIGHT,
  DEFAULT_SPRING,
  DEFAULT_VELOCITY_THRESHOLD,
  HANDLE_HIT_SLOP,
  SNAP_BIAS,
  THEME,
};
