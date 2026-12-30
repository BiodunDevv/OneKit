import { palette } from '../../styles/colors';
import type { IListPalette, TListTheme } from './types';

const LIST_ROW_HEIGHT = 46;
const LIST_ROW_PADDING_X = 16;
const LIST_CORNER_RADIUS = 22;
const LIST_SECTION_GAP = 28;
const LIST_ICON_WIDTH = 24;
const LIST_ICON_GAP = 10;
const LIST_SEPARATOR_INSET = LIST_ROW_PADDING_X;
const LIST_SEPARATOR_INSET_ICON = LIST_ROW_PADDING_X + LIST_ICON_WIDTH + LIST_ICON_GAP;
const LIST_THEME: Record<TListTheme, IListPalette> = {
  dark: {
    cardBg: palette.hex16161a,
    cardBorder: palette.rgba_255_255_255_0d02,
    separator: palette.rgba_255_255_255_0d09,
    header: palette.rgba_235_235_245_0d5,
    footer: palette.rgba_235_235_245_0d4,
    text: palette.hexfafafa,
    secondaryText: palette.rgba_235_235_245_0d5,
    chevron: palette.rgba_235_235_245_0d35,
    destructive: palette.hexff6b6b,
    highlight: palette.rgba_255_255_255_0d07,
  },
  light: {
    cardBg: palette.hexffffff,
    cardBorder: palette.rgba_60_60_67_0d08,
    separator: palette.rgba_60_60_67_0d15,
    header: palette.rgba_60_60_67_0d6,
    footer: palette.rgba_60_60_67_0d5,
    text: palette.hex000000,
    secondaryText: palette.rgba_60_60_67_0d6,
    chevron: palette.rgba_60_60_67_0d3,
    destructive: palette.hexdc2626,
    highlight: palette.rgba_0_0_0_0d04,
  },
};

export {
  LIST_CORNER_RADIUS,
  LIST_ICON_GAP,
  LIST_ICON_WIDTH,
  LIST_ROW_HEIGHT,
  LIST_ROW_PADDING_X,
  LIST_SECTION_GAP,
  LIST_SEPARATOR_INSET,
  LIST_SEPARATOR_INSET_ICON,
  LIST_THEME,
};
