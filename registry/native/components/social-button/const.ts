import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import type { TSocialPalette, TSocialProvider, TSocialVariant } from './types';

interface IBrand {
  readonly label: string;
  readonly color: string;
  readonly onColor: string;
}
const BRANDS: Record<TSocialProvider, IBrand> = {
  google: {
    label: 'Continue with Google',
    color: palette.hexffffff,
    onColor: palette.hex18181b,
  },
  x: { label: 'Continue with X', color: palette.hex000000, onColor: palette.hexffffff },
  github: {
    label: 'Continue with GitHub',
    color: palette.hex181717,
    onColor: palette.hexffffff,
  },
  apple: { label: 'Continue with Apple', color: palette.hex000000, onColor: palette.hexffffff },
  pinterest: {
    label: 'Continue with Pinterest',
    color: palette.hexe60023,
    onColor: palette.hexffffff,
  },
  tiktok: {
    label: 'Continue with TikTok',
    color: palette.hex000000,
    onColor: palette.hexffffff,
  },
  meta: { label: 'Continue with Meta', color: palette.hex0081fb, onColor: palette.hexffffff },
};
const SURFACE = palette.hexffffff;
const BORDER = palette.hexe4e4e7;
const LABEL = palette.hex18181b;
function paletteFor(provider: TSocialProvider, variant: TSocialVariant): TSocialPalette {
  const brand = BRANDS[provider];
  if (variant === 'filled') {
    return {
      surface: brand.color,
      border: provider === 'google' ? BORDER : brand.color,
      label: brand.onColor,
      icon: provider === 'google' ? undefined : brand.onColor,
    };
  }
  if (variant === 'ghost') {
    return { surface: 'transparent', border: 'transparent', label: LABEL };
  }
  return { surface: SURFACE, border: BORDER, label: LABEL };
}
const BUTTON_RADIUS = 12;
const BORDER_WIDTH = 1;
const PADDING_X = 16;
const PADDING_Y = 12;
const GAP = 10;
const ICON_SIZE = 20;
const PRESS_SPRING: WithSpringConfig = {
  damping: 18,
  stiffness: 320,
  mass: 0.5,
};

export type { IBrand };
export {
  BORDER_WIDTH,
  BRANDS,
  BUTTON_RADIUS,
  GAP,
  ICON_SIZE,
  PADDING_X,
  PADDING_Y,
  PRESS_SPRING,
  paletteFor,
};
