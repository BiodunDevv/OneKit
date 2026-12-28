import { palette } from '../../styles/colors';
import type { ITabBar, ITabItem } from './types';

const DEFAULT_ITEMS: ITabItem[] = [
  { keyPath: '/', name: 'home' },
  { keyPath: '/works', name: 'works' },
  { keyPath: '/blog', name: 'blog' },
  { keyPath: '/about', name: 'about' },
];
const DEFAULT_LIGHT_THEME: ITabBar = {
  tabBackground: palette.hex000000,
  inactiveText: palette.hexffffff,
  activeText: palette.hexffffff,
  shadowColor: palette.rgba_0_0_0_0d3,
  glassBackground: palette.rgba_0_0_0_0d1,
};
const DEFAULT_DARK_THEME: ITabBar = {
  tabBackground: palette.hexffffff,
  inactiveText: palette.hex000000,
  activeText: palette.hex000000,
  shadowColor: palette.rgba_255_255_255_0d2,
  glassBackground: palette.rgba_255_255_255_0d1,
};

export { DEFAULT_DARK_THEME, DEFAULT_ITEMS, DEFAULT_LIGHT_THEME };
