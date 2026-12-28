import { palette } from '../../styles/colors';
import type { ICardLayout } from './types';
export const DEFAULT_TITLE = 'We operate at the intersection of technology, finance, and wellness.';
export const DEFAULT_ACTION_LABEL = 'Find your perfect choice';
export const DEFAULT_PHOTOS = [
  '/native/art/1.jpg',
  '/native/art/2.jpg',
  '/native/art/3.jpg',
] as const;
export const CONTENT_HORIZONTAL_PADDING = 24;
export const STACK_WIDTH = 320;
export const STACK_HEIGHT = 236;
export const CARD_WIDTH = 124;
export const CARD_HEIGHT = 124;
export const CARD_RADIUS = 22;
export const CARD_BORDER_WIDTH = 5.5;
export const CARD_LAYOUTS: ICardLayout[] = [
  { rotate: -2, translateX: -2, translateY: -20 },
  { rotate: -13, translateX: -78, translateY: 12 },
  { rotate: 9, translateX: 76, translateY: 6 },
];
export const ENTRANCE_START_SCALE = 0.88;
export const ENTRANCE_STAGGER = 90;
export const ENTRANCE_SPRING = {
  damping: 14,
  stiffness: 120,
  mass: 0.9,
} as const;
export const FLOAT_DISTANCE = 6;
export const FLOAT_DURATION = 2600;
export const FLOAT_STAGGER = 320;
export const ACTION_HEIGHT = 40;
export const ACTION_HORIZONTAL_PADDING = 18;
export const COLORS = {
  screen: palette.hexf7f7f6,
  card: palette.hexffffff,
  placeholder: palette.hexe8e8e6,
  title: palette.hex1a1a1a,
  action: palette.hex1f1f1f,
  actionPressed: palette.hex0a0a0a,
  actionBorder: palette.hexb9b9b8,
  actionLabel: palette.hexf3f1f1,
} as const;
