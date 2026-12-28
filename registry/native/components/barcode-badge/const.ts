import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { TBarcodePalette } from './types';

const MONO_FONT = Platform.select<string>({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
const DEFAULT_PALETTE: TBarcodePalette = {
  bars: palette.hex18181b,
  label: palette.hex18181b,
};
const BAR_COUNT = 28;
const BAR_GAP = 1;
const BARS_HEIGHT = 24;

export { BAR_COUNT, BAR_GAP, BARS_HEIGHT, DEFAULT_PALETTE, MONO_FONT };
