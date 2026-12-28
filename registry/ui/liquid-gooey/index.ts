import { GooeyRoot } from './Gooey';
import { LiquidItem } from './LiquidItem';

export const Liquid = Object.assign(GooeyRoot, { Item: LiquidItem });

export type { GooeyProps as LiquidProps } from './Gooey';
export type { DissolveOptions } from './GooeyItem';
export type { CornerRadii } from './geometry';
export type { ImageMeltOptions } from './imageMelt';
export { IMAGE_MELT_DEFAULTS } from './imageMelt';
export type {
  BendTuning,
  LiquidEffect,
  LiquidItemProps,
  MorphTuning,
  MoveTuning,
} from './LiquidItem';
export type { EvolveOptions, MoveOptions } from './observer';
export { EVOLVE_DEFAULTS, MOVE_DEFAULTS } from './observer';
export type { SpringConfig, Transition, TransitionPreset } from './spring';
export { easingFunction, presets } from './spring';
