import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { TProfilePalette } from './types';

const DEFAULT_PALETTE: TProfilePalette = {
  surface: palette.hexfaf7f0,
  cover: palette.hexf4f4f5,
  name: palette.hex18181b,
  handle: palette.hexa1a1aa,
  bio: palette.hex3f3f46,
  location: palette.hex52525b,
  action: palette.hexede9dd,
  actionLabel: palette.hex18181b,
  avatarRing: palette.hexfaf7f0,
  outline: palette.hexffffff,
};
const DARK_PALETTE: TProfilePalette = {
  surface: palette.hex131315,
  cover: palette.hex1c1c1f,
  name: palette.hexfafafa,
  handle: palette.hex71717a,
  bio: palette.hexd4d4d8,
  location: palette.hexa1a1aa,
  action: palette.hex26262a,
  actionLabel: palette.hexfafafa,
  avatarRing: palette.hex131315,
  outline: palette.hex0b0b0c,
};
const CARD_WIDTH = 320;
const CARD_RADIUS = 34;
const OUTLINE_WIDTH = 10;
const COVER_HEIGHT = 108;
const COVER_BOTTOM_RADIUS = 20;
const ACTION_RADIUS = 14;
const AVATAR_SIZE = 60;
const AVATAR_RADIUS = 18;
const AVATAR_RING = 3;
const AVATAR_INSET = 16;
const AVATAR_OVERLAP = 0.45;
const PRESS_SPRING: WithSpringConfig = {
  damping: 18,
  stiffness: 320,
  mass: 0.5,
};

export {
  ACTION_RADIUS,
  AVATAR_INSET,
  AVATAR_OVERLAP,
  AVATAR_RADIUS,
  AVATAR_RING,
  AVATAR_SIZE,
  CARD_RADIUS,
  CARD_WIDTH,
  COVER_BOTTOM_RADIUS,
  COVER_HEIGHT,
  DARK_PALETTE,
  DEFAULT_PALETTE,
  OUTLINE_WIDTH,
  PRESS_SPRING,
};
