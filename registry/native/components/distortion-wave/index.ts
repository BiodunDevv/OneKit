/* Distortion waves for React Native.

   <DistortionWave> is the component, <WaveLive> a layer of a view it draws
   itself every frame, bent with the rest. The model is exported too, for those who
   want to draw the wave over something else. */

export type {
  DistortionWaveHandle,
  DistortionWaveProps,
  PaletteLike,
  PlayOptions,
  SourceLike,
  ViewInstance,
  WaveStyleInput,
} from './DistortionWave';
export { DistortionWave } from './DistortionWave';
export type { WaveLiveProps } from './live';
export { WaveLive } from './live';
export type {
  Appearance,
  Front,
  Palette,
  PaletteName,
  Point,
  Rect,
  RGB,
  WaveStyle,
  WaveType,
} from './model';

export {
  bezierAt,
  COVER_ZONE,
  defaultStyle,
  duration,
  hexToRgb,
  LIGHT,
  LIGHT_PALETTES,
  LUMPS,
  lightPalette,
  lightSinglePalette,
  lightStyle,
  PALETTES,
  singlePalette,
  smooth,
  waveFront,
} from './model';
export { forgetUsualPress, pressedStyle } from './pressure';
