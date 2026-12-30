import { palette } from '../../styles/colors';
import type { TIconTileTone } from './types';

const DEFAULT_ICON_TILE_SIZE = 56;
const ICON_TILE_RADIUS_RATIO = 0.2296;
const ICON_TILE_GLYPH_RATIO = 0.58;
const DEFAULT_GLOSS_OPACITY = 0.22;
const ICON_TILE_TONES: Record<TIconTileTone, readonly [string, string]> = {
  red: [palette.hexf26c63, palette.hexd6382c],
  orange: [palette.hexfca652, palette.hexf0761a],
  yellow: [palette.hexffd34e, palette.hexf2ae12],
  green: [palette.hex7fd98a, palette.hex34a853],
  teal: [palette.hex5fd6c8, palette.hex17a99a],
  blue: [palette.hex5ea9f7, palette.hex1268d8],
  indigo: [palette.hex8e93f2, palette.hex4e51cc],
  purple: [palette.hexc07bf0, palette.hex8a32c9],
  pink: [palette.hexf572b0, palette.hexd6217c],
  gray: [palette.hexa3a3ac, palette.hex6b6b75],
};

export {
  DEFAULT_GLOSS_OPACITY,
  DEFAULT_ICON_TILE_SIZE,
  ICON_TILE_GLYPH_RATIO,
  ICON_TILE_RADIUS_RATIO,
  ICON_TILE_TONES,
};
