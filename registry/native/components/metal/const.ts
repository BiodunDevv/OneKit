import { palette } from '../../styles/colors';
import type { MetalStop } from './types';

const CONF = {
  borderWidth: 2,
  softness: 1,
  opacity: 1,
  glow: 0.35,
  sheen: 0.35,
  speed: 1,
  bands: 3,
  sharpness: 2.2,
  distortion: 0.35,
  noiseScale: 1,
  bevel: 0.6,
  contrast: 1.2,
  direction: 0,
} as const;
const DEFAULT_COLORS: readonly MetalStop[] = [
  palette.hex28304a,
  palette.hex9fe8ff,
  palette.hexffffff,
  palette.hexffc2d8,
  palette.hex8f7bd6,
  palette.hex2b2740,
];
const METAL_COLORS = {
  chromatic: DEFAULT_COLORS,
  silver: [
    palette.hex3c4148,
    palette.hexc2cad2,
    palette.hexffffff,
    palette.hex8d959e,
    palette.hexeef2f6,
    palette.hex454b52,
  ],
  gold: [
    palette.hex4a3410,
    palette.hexc79b45,
    palette.hexfff6d0,
    palette.hexe0b25c,
    palette.hexfffbe8,
    palette.hex553d16,
  ],
  copper: [
    palette.hex3d1f12,
    palette.hexb96a45,
    palette.hexffd9c0,
    palette.hex8e4529,
    palette.hexffe6d6,
    palette.hex42231a,
  ],
  oil: [
    palette.hex1a1140,
    palette.hex00e5ff,
    palette.hexf3e9ff,
    palette.hexff2fd0,
    palette.hex7b3bff,
    palette.hex1d1235,
  ],
} as const satisfies Record<string, readonly MetalStop[]>;

export { CONF, DEFAULT_COLORS, METAL_COLORS };
