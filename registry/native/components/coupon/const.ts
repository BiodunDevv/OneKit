import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { TCouponPalette } from './types';

const MONO_FONT = Platform.select<string>({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
const DEFAULT_PALETTE: TCouponPalette = {
  surface: palette.hexffffff,
  border: palette.hexe4e4e7,
  code: palette.hex18181b,
  icon: palette.hexa1a1aa,
  accent: palette.hexffe4e6,
  accentLabel: palette.hexbe123c,
};
const EMERALD_PALETTE: TCouponPalette = {
  surface: palette.hexffffff,
  border: palette.hexe4e4e7,
  code: palette.hex18181b,
  icon: palette.hexa1a1aa,
  accent: palette.hexd1fae5,
  accentLabel: palette.hex047857,
};
const INK_PALETTE: TCouponPalette = {
  surface: palette.hex131315,
  border: palette.hex3f3f46,
  code: palette.hexfafafa,
  icon: palette.hex71717a,
  accent: palette.hexfafafa,
  accentLabel: palette.hex18181b,
};
const COUPON_RADIUS = 10;
const BORDER_WIDTH = 2;
const SECTION_PADDING_X = 12;
const SECTION_PADDING_Y = 8;
const ICON_SIZE = 16;

export {
  BORDER_WIDTH,
  COUPON_RADIUS,
  DEFAULT_PALETTE,
  EMERALD_PALETTE,
  ICON_SIZE,
  INK_PALETTE,
  MONO_FONT,
  SECTION_PADDING_X,
  SECTION_PADDING_Y,
};
