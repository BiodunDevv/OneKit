import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { TTicketPalette } from './types';

const MONO_FONT = Platform.select<string>({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
const DEFAULT_PALETTE: TTicketPalette = {
  surface: palette.hex18181b,
  ink: palette.hexfafafa,
  muted: palette.hexa1a1aa,
  perforation: palette.hex52525b,
  bars: palette.hexfafafa,
};
const TICKET_WIDTH = 360;
const TICKET_RADIUS = 16;
const STUB_WIDTH = 96;
const NOTCH_RADIUS = 9;
const BAR_COUNT = 18;
const BARCODE_HEIGHT = 64;
const BARCODE_WIDTH = 32;

export {
  BAR_COUNT,
  BARCODE_HEIGHT,
  BARCODE_WIDTH,
  DEFAULT_PALETTE,
  MONO_FONT,
  NOTCH_RADIUS,
  STUB_WIDTH,
  TICKET_RADIUS,
  TICKET_WIDTH,
};
