import { palette } from '../../styles/colors';

const DEFAULTS = {
  VARIANT: 'studio',
  ACCENT: palette.hex1a5766,
  BASE: palette.hex080f14,
  BASE_OPACITY: 1,
  INTENSITY: 1,
  GRAIN: 0.012,
  SPEED: 1,
  HEIGHT: 260,
  BORDER_RADIUS: 0,
} as const;
const STATIC_TIME = 6.2;

export { DEFAULTS, STATIC_TIME };
