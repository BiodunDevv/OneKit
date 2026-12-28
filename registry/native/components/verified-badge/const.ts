import { palette } from '../../styles/colors';
import type { TVerifiedPalette } from './types';

const DEFAULT_PALETTE: TVerifiedPalette = {
  surface: palette.hexffffff,
  border: palette.hexe4e4e7,
  name: palette.hex18181b,
  handle: palette.hexa1a1aa,
  check: palette.hex0ea5e9,
  checkMark: palette.hexffffff,
};
const EMERALD_PALETTE: TVerifiedPalette = {
  surface: palette.hexffffff,
  border: palette.hexe4e4e7,
  name: palette.hex18181b,
  handle: palette.hexa1a1aa,
  check: palette.hex10b981,
  checkMark: palette.hexffffff,
};
const INK_PALETTE: TVerifiedPalette = {
  surface: palette.hex131315,
  border: palette.hex27272a,
  name: palette.hexfafafa,
  handle: palette.hex71717a,
  check: palette.hexfafafa,
  checkMark: palette.hex131315,
};
const BADGE_RADIUS = 999;
const BORDER_WIDTH = 1;
const PADDING_X = 12;
const PADDING_Y = 6;
const GAP = 6;
const CHECK_SIZE = 20;

export {
  BADGE_RADIUS,
  BORDER_WIDTH,
  CHECK_SIZE,
  DEFAULT_PALETTE,
  EMERALD_PALETTE,
  GAP,
  INK_PALETTE,
  PADDING_X,
  PADDING_Y,
};
