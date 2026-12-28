/* Distortion waves — the two screens the lens bends.

   A screen is a picture of one view (makeImageFromView), made a GPU texture
   on the UI thread, with two blurred copies made from it once: the near one
   at 7pt, as the SwiftUI stage's first copy, and the far one at the style's
   blur radius. The copies are downsampled so the blur stays cheap, and kept,
   so a frame of the wave is one draw that reads them. */

import {
  FilterMode,
  MipmapMode,
  type SkImage,
  Skia,
  type SkShader,
  TileMode,
} from '@shopify/react-native-skia';

export const NEAR = 7;

export interface Screen {
  shaders: SkShader[];
  images: SkImage[];
  blur: number;
}

function toTexture(image: SkImage): SkImage {
  'worklet';
  const surface = Skia.Surface.MakeOffscreen(image.width(), image.height());
  if (!surface) return image;
  surface.getCanvas().drawImage(image, 0, 0);
  surface.flush();
  return surface.makeImageSnapshot();
}

function blurred(sharp: SkImage, widthPt: number, heightPt: number, sigmaPt: number): SkImage {
  'worklet';
  const W = sharp.width();
  const H = sharp.height();
  const pxPerPt = W / widthPt;
  const sigmaPx = sigmaPt * pxPerPt;
  const f = Math.max(1, Math.min(sigmaPx / 6, 8));
  const dw = Math.max(1, Math.round(W / f));
  const dh = Math.max(1, Math.round(H / f));
  const surface = Skia.Surface.MakeOffscreen(dw, dh);
  if (!surface) return sharp;
  const canvas = surface.getCanvas();
  canvas.scale(dw / W, dh / H);
  const paint = Skia.Paint();
  paint.setImageFilter(Skia.ImageFilter.MakeBlur(sigmaPx, sigmaPx, TileMode.Clamp, null));
  canvas.drawImage(sharp, 0, 0, paint);
  surface.flush();
  return surface.makeImageSnapshot();
}

function shaderOf(image: SkImage, widthPt: number, heightPt: number): SkShader {
  'worklet';
  const m = Skia.Matrix();
  m.scale(widthPt / image.width(), heightPt / image.height());
  return image.makeShaderOptions(
    TileMode.Clamp,
    TileMode.Clamp,
    FilterMode.Linear,
    MipmapMode.None,
    m,
  );
}

export function buildScreen(
  picture: SkImage,
  widthPt: number,
  heightPt: number,
  blurPt: number,
): Screen {
  'worklet';
  const sharp = toTexture(picture);
  const far = Math.max(blurPt, NEAR);
  const near = blurred(sharp, widthPt, heightPt, NEAR);
  const farImage = blurred(sharp, widthPt, heightPt, far);
  return {
    shaders: [
      shaderOf(sharp, widthPt, heightPt),
      shaderOf(near, widthPt, heightPt),
      shaderOf(farImage, widthPt, heightPt),
    ],
    images: [sharp, near, farImage],
    blur: far,
  };
}

export function reblurScreen(
  screen: Screen,
  widthPt: number,
  heightPt: number,
  blurPt: number,
): Screen {
  'worklet';
  const far = Math.max(blurPt, NEAR);
  if (far === screen.blur) return screen;
  const farImage = blurred(screen.images[0], widthPt, heightPt, far);
  return {
    shaders: [screen.shaders[0], screen.shaders[1], shaderOf(farImage, widthPt, heightPt)],
    images: [screen.images[0], screen.images[1], farImage],
    blur: far,
  };
}
