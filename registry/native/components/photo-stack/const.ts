import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { TPhotoStackPalette } from './types';

const DEFAULT_PALETTE: TPhotoStackPalette = {
  frame: palette.hexffffff,
  photo: palette.hexf4f4f5,
  caption: palette.hex71717a,
};
const STACK_SIZE = 128;
const ROTATIONS: readonly number[] = [-6, 2, -2];
const OFFSETS: readonly number[] = [-24, 0, 24];
const LIFT = 8;
const LIFT_SPRING: WithSpringConfig = {
  damping: 16,
  stiffness: 220,
  mass: 0.6,
};

export { DEFAULT_PALETTE, LIFT, LIFT_SPRING, OFFSETS, ROTATIONS, STACK_SIZE };
