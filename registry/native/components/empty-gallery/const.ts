import { palette } from '../../styles/colors';
import type { ICardLayout } from './types';
export const DEFAULT_TITLE = 'Add Photos to your walk';
export const DEFAULT_DESCRIPTION = 'A space for your sunset, tree and flower photos.';
export const DEFAULT_ACTION_LABEL = 'Add Photos';
export const DEFAULT_PHOTOS = [
  '/native/art/2.jpg',
  '/native/art/3.jpg',
  '/native/art/4.jpg',
  '/native/art/5.jpg',
] as const;
export const STACK_WIDTH = 268;
export const STACK_HEIGHT = 212;
export const CARD_WIDTH = 132;
export const CARD_HEIGHT = 132;
export const CARD_RADIUS = 25;
export const CARD_BORDER_WIDTH = 4;
export const CARD_LAYOUTS: ICardLayout[] = [
  { rotate: '-16deg', translateX: -52, translateY: 6 },
  { rotate: '-5deg', translateX: -16, translateY: -35 },
  { rotate: '13deg', translateX: 66, translateY: 0 },
  { rotate: '-1deg', translateX: 0, translateY: 34 },
];
export const ACTION_HEIGHT = 50;
export const ACTION_HORIZONTAL_PADDING = 22;
export const COLORS = {
  screen: palette.hexfbfbfb,
  card: palette.hexffffff,
  placeholder: palette.hexececee,
  ink: palette.hex0b0b0c,
  body: palette.hex111113,
  action: palette.hex0b0b0c,
  actionPressed: palette.hex333336,
  actionLabel: palette.hexffffff,
} as const;
