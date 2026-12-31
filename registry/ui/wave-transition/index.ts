/* Distortion waves for React.

   <WaveTransition> is the component. WaveController is the same wave
   without React, for any element. The model and the renderer are exported
   for those who want to draw the wave themselves. */

export type { CaptureFunction, CaptureRequest, Snapshot, SnapshotOptions } from './capture';
export { backgroundOf, onLightSurface, snapshot } from './capture';
export type {
  PaletteLike,
  PlayOptions,
  SourceLike,
  WaveOptions,
  WaveStyleInput,
} from './controller';
export { WaveController } from './controller';
export type {
  Appearance,
  Front,
  Palette,
  PaletteName,
  Particle,
  Point,
  Rect,
  RGB,
  Spot,
  WaveStyle,
  WaveType,
} from './model';
export {
  bezierEase,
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
  makeParticles,
  newFront,
  PALETTES,
  particleAt,
  rgbToHex,
  rimLumps,
  singlePalette,
  smooth,
  waveFront,
} from './model';
export type { DotBuffer, FrameOptions, RendererOptions, ScreenSlot } from './renderer';
export { WaveRenderer } from './renderer';
export type { WaveTransitionHandle, WaveTransitionProps } from './wave-transition';
export { WaveTransition } from './wave-transition';
