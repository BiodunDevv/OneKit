import { Platform } from 'react-native';
import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { TPolaroidPalette } from './types';

const SERIF_FONT = Platform.select<string>({
  ios: 'Georgia',
  android: 'serif',
  default: 'serif',
});
const MONO_FONT = Platform.select<string>({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
const DEFAULT_PALETTE: TPolaroidPalette = {
  paper: palette.hexffffff,
  caption: palette.hex27272a,
  meta: palette.hexa1a1aa,
  photo: palette.hexf4f4f5,
  tape: palette.rgba_254_243_199_0d9,
  tapeBorder: palette.rgba_253_230_138_0d7,
};
const POLAROID_WIDTH = 280;
const TILT = -2;
const LIFT = 6;
const TAPE_WIDTH = 96;
const TAPE_HEIGHT = 28;
const TAPE_TILT = -3;
const LIFT_SPRING: WithSpringConfig = {
  damping: 16,
  stiffness: 220,
  mass: 0.6,
};

export {
  DEFAULT_PALETTE,
  LIFT,
  LIFT_SPRING,
  MONO_FONT,
  POLAROID_WIDTH,
  SERIF_FONT,
  TAPE_HEIGHT,
  TAPE_TILT,
  TAPE_WIDTH,
  TILT,
};
