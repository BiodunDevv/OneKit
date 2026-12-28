import { Skia, type SkTypeface, matchFont as systemFont } from '@shopify/react-native-skia';
import { Platform } from 'react-native';

/** The browser has no system fonts for Skia. Set a typeface there before drawing text. */
const web = globalThis as { onekitTypeface?: SkTypeface };

export const matchFont: typeof systemFont = (style, manager) => {
  if (Platform.OS === 'web' && web.onekitTypeface)
    return Skia.Font(web.onekitTypeface, style?.fontSize);
  return systemFont(style, manager);
};
