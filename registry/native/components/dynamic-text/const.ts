import { palette } from '../../styles/colors';
import type { DotConfig, TextConfig, TimingConfig } from './types';

const DEFAULT_TIMING: TimingConfig = {
  interval: 300,
  animationDuration: 200,
} as const;
const DEFAULT_DOT: DotConfig = {
  visible: true,
  size: 8,
  color: palette.hexffffffff,
} as const;
const DEFAULT_TEXT: TextConfig = {
  fontSize: 24,
  fontWeight: '500',
  color: palette.hexffffffff,
} as const;

export { DEFAULT_DOT, DEFAULT_TEXT, DEFAULT_TIMING };
