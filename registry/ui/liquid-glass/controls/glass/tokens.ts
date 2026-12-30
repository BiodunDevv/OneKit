import { glassColors } from '@/lib/glass-colors';
export type GlassThemeName = 'light' | 'dark';

export type GlassTokens = {
  surface: string;
  track: string;
  accent: string;
  accentDeep: string;
  frostCenter: string;
  frostEdge: string;
  text: string;
  textMuted: string;
  well: string;
};

export const glassTokens: Record<GlassThemeName, GlassTokens> = {
  light: {
    surface: glassColors.surface,
    track: glassColors.track,
    accent: glassColors.accent,
    accentDeep: glassColors.accentDeep,
    frostCenter: glassColors.frost,
    frostEdge: glassColors.frostEdge,
    text: glassColors.ink,
    textMuted: glassColors.inkMuted,
    well: 'color-mix(in srgb, black 5.5%, transparent)',
  },
  dark: {
    surface: glassColors.night,
    track: glassColors.nightTrack,
    accent: glassColors.accent,
    accentDeep: glassColors.accentDeep,
    frostCenter: glassColors.nightFrost,
    frostEdge: glassColors.nightEdge,
    text: glassColors.paper,
    textMuted: glassColors.paperMuted,
    well: 'color-mix(in srgb, white 6%, transparent)',
  },
};

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
