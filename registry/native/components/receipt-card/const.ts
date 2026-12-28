import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { TReceiptPalette } from './types';

const MONO_FONT = Platform.select<string>({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
const DEFAULT_PALETTE: TReceiptPalette = {
  paper: palette.hexffffff,
  ink: palette.hex18181b,
  muted: palette.hex71717a,
  rule: palette.hexd4d4d8,
  leader: palette.hexa1a1aa,
  accent: palette.hex18181b,
};
const PAPER_WIDTH = 320;
const PAPER_PADDING = 20;
const TILT_ANGLE = '-1deg';
const TEETH_WIDTH = 20;
const TEETH_HEIGHT = 10;
const BAR_COUNT = 32;
const BARCODE_HEIGHT = 32;
const BARCODE_WIDTH = 160;

export {
  BAR_COUNT,
  BARCODE_HEIGHT,
  BARCODE_WIDTH,
  DEFAULT_PALETTE,
  MONO_FONT,
  PAPER_PADDING,
  PAPER_WIDTH,
  TEETH_HEIGHT,
  TEETH_WIDTH,
  TILT_ANGLE,
};
