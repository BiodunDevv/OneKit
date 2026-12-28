import type { BlurTint } from 'expo-blur';
import { palette } from '../../styles/colors';

const DisclosureGroupThemes = {
  light: {
    cardBackground: palette.hexffffff,
    itemBackground: palette.hexf4f4f5,
    separatorColor: palette.hexe4e4e7,
    textColor: palette.hex09090b,
    secondaryTextColor: palette.hex71717a,
    chevronColor: palette.hex71717a,
    blurTint: 'light' as BlurTint,
  },
  dark: {
    cardBackground: palette.hex18181b,
    itemBackground: palette.hex27272a,
    separatorColor: palette.hex3f3f46,
    textColor: palette.hexfafafa,
    secondaryTextColor: palette.hexa1a1aa,
    chevronColor: palette.hexa1a1aa,
    blurTint: 'dark' as BlurTint,
  },
  ocean: {
    cardBackground: palette.hex0c4a6e,
    itemBackground: palette.hex075985,
    separatorColor: palette.hex0369a1,
    textColor: palette.hexe0f2fe,
    secondaryTextColor: palette.hex7dd3fc,
    chevronColor: palette.hex7dd3fc,
    blurTint: 'dark' as BlurTint,
  },
  sunset: {
    cardBackground: palette.hex7c2d12,
    itemBackground: palette.hex9a3412,
    separatorColor: palette.hexc2410c,
    textColor: palette.hexfed7aa,
    secondaryTextColor: palette.hexfdba74,
    chevronColor: palette.hexfdba74,
    blurTint: 'dark' as BlurTint,
  },
  forest: {
    cardBackground: palette.hex14532d,
    itemBackground: palette.hex166534,
    separatorColor: palette.hex15803d,
    textColor: palette.hexd1fae5,
    secondaryTextColor: palette.hex86efac,
    chevronColor: palette.hex86efac,
    blurTint: 'dark' as BlurTint,
  },
  midnight: {
    cardBackground: palette.hex1e1b4b,
    itemBackground: palette.hex312e81,
    separatorColor: palette.hex3730a3,
    textColor: palette.hexddd6fe,
    secondaryTextColor: palette.hexa5b4fc,
    chevronColor: palette.hexa5b4fc,
    blurTint: 'dark' as BlurTint,
  },
} as const;

export { DisclosureGroupThemes };
