import type { SkTypeface } from '@shopify/react-native-skia';
import { LoadSkiaWeb } from '@shopify/react-native-skia/lib/module/web';
import { allowSoftwareSkia } from './skia-software';

let ready = false;

export const loadSkia = async () => {
  await LoadSkiaWeb({ locateFile: (file) => `/native/${file}` });
  if (!ready) {
    ready = true;
    allowSoftwareSkia();
  }
  // Skia may only be imported once CanvasKit is there.
  const { Skia } = await import('@shopify/react-native-skia');
  // The browser has no system fonts for Skia, so the previews bring one.
  const data = await Skia.Data.fromURI('/native/art/Geist-Regular.ttf');
  (globalThis as { onekitTypeface?: SkTypeface }).onekitTypeface =
    Skia.Typeface.MakeFreeTypeFaceFromData(data) ?? undefined;
};
