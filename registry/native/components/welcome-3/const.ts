import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { IWelcomeAction, IWelcomeCard } from './types';
export const DEFAULT_WORDMARK = 'onekit';
export const DEFAULT_TITLE_LINES = ['Your own', 'Personal Stylist'];
export const DEFAULT_ACTIONS: IWelcomeAction[] = [
  {
    key: 'apple',
    label: 'Continue with Apple',
    icon: 'apple',
    variant: 'primary',
  },
  {
    key: 'google',
    label: 'Continue with Google',
    icon: 'google',
    variant: 'primary',
  },
  {
    key: 'email',
    label: 'Continue with Email',
    variant: 'secondary',
  },
];
export const DEFAULT_LEGAL_PREFIX = 'By using OneKit you agree to our';
export const DEFAULT_TERMS_LABEL = 'Terms';
export const DEFAULT_LEGAL_SEPARATOR = 'and';
export const DEFAULT_PRIVACY_LABEL = 'Privacy Policy';
export const CARDS: IWelcomeCard[] = [
  { key: 'a', size: 150, top: 0.14, left: -0.08, rotate: -9, image: { uri: '/native/art/4.jpg' } },
  { key: 'b', size: 172, top: 0.12, left: 0.36, rotate: 6, image: { uri: '/native/art/1.jpg' } },
  { key: 'c', size: 118, top: 0.19, left: 0.83, rotate: 13, image: { uri: '/native/art/3.jpg' } },
  { key: 'd', size: 132, top: 0.35, left: 0.02, rotate: 7, image: { uri: '/native/art/6.jpg' } },
  { key: 'e', size: 164, top: 0.33, left: 0.5, rotate: -7, image: { uri: '/native/art/2.jpg' } },
];
export const CARD_RADIUS = 30;
export const ICON_SIZE = 17;
export const CONTENT_HORIZONTAL_PADDING = 24;
export const ACTION_HEIGHT = 50;
export const ACTION_RADIUS = 12;
export const ACTION_GAP = 8;
export const WORDMARK_SIZE = 24;
export const SERIF_FONT = Platform.select({
  android: 'serif',
  default: 'Georgia',
});
export const COLORS = {
  screen: palette.hex000,
  card: palette.hex161618,
  wordmark: palette.hexffffff,
  title: palette.hexffffff,
  primary: palette.hexffffff,
  primaryPressed: palette.hexe9e9e9,
  primaryLabel: palette.hex000,
  secondary: palette.rgba_255_255_255_0d12,
  secondaryPressed: palette.rgba_255_255_255_0d18,
  secondaryLabel: palette.hexffffff,
  legal: palette.hex8e8e93,
  legalLink: palette.hexffffff,
} as const;
