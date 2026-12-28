import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { TBookPalette } from './types';

const SERIF_FONT = Platform.select<string>({
  ios: 'Georgia',
  android: 'serif',
  default: 'serif',
});
const MONO_FONT = Platform.select<string>({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
const DEFAULT_PALETTE: TBookPalette = {
  cover: palette.hex18181b,
  coverText: palette.hexffffff,
  spine: palette.rgba_0_0_0_0d25,
  page: palette.hexffffff,
  pageEdge: palette.hexe4e4e7,
  rule: palette.rgba_255_255_255_0d2,
};
const PAPER_PALETTE: TBookPalette = {
  cover: palette.hexfffbeb,
  coverText: palette.hex18181b,
  spine: palette.rgba_0_0_0_0d12,
  page: palette.hexffffff,
  pageEdge: palette.hexe4e4e7,
  rule: palette.rgba_0_0_0_0d2,
};
const BOOK_WIDTH = 240;
const ASPECT_RATIO = 3 / 4;
const PAGE_BLEED = 6;
const PAGE_INSET = 4;
const SPINE_INSET = 12;
const SPINE_WIDTH = 10;
const COVER_RADIUS = 6;
const SPINE_RADIUS = 2;
const PAGE_LINE = 3;
const PAGE_GAP = 1;

export {
  ASPECT_RATIO,
  BOOK_WIDTH,
  COVER_RADIUS,
  DEFAULT_PALETTE,
  MONO_FONT,
  PAGE_BLEED,
  PAGE_GAP,
  PAGE_INSET,
  PAGE_LINE,
  PAPER_PALETTE,
  SERIF_FONT,
  SPINE_INSET,
  SPINE_RADIUS,
  SPINE_WIDTH,
};
