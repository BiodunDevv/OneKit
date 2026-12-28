import { palette } from '../../styles/colors';

const MAX_STOPS = 16;
const DEFAULT_COLORS = [
  palette.hex8d6869,
  palette.hex5a8ea6,
  palette.hexb9c96e,
  palette.hexc7c571,
  palette.hexcb706f,
  palette.hex7e5e5f,
];
const DEFAULT_BASE_COLOR = palette.hexffffff;
const DEFAULT_BAND_GAP = 4;
const DEFAULT_BAND_COUNT = 8;
const DEFAULT_SPEED = 1;
const _CYCLE_SECONDS = 4;

export {
  _CYCLE_SECONDS,
  DEFAULT_BAND_COUNT,
  DEFAULT_BAND_GAP,
  DEFAULT_BASE_COLOR,
  DEFAULT_COLORS,
  DEFAULT_SPEED,
  MAX_STOPS,
};
