import { round as n } from './math';
export const TILE = 60;
export const PAD = 10;
export const GAP = 6;
export const CORNER = 20;
export const ROUND = CORNER + PAD;
export const PLUS = TILE / 2;
export const COLLAR = PLUS + PAD;
export const DROP = PAD / 2;
export const BAR = { w: 4 * TILE + 2 * GAP + 2 * COLLAR + 2 * PAD, h: TILE + 2 * PAD };
export const ARC = BAR.h + DROP;
export const HEIGHT = BAR.h + ARC - DROP;
export const CONE = ARC - PAD;
export const THIRD = Math.PI / 3;
export const ORBIT =
  ((2 / 3) * (CONE ** 3 - PLUS ** 3) * Math.sin(THIRD / 2)) /
  ((CONE ** 2 - PLUS ** 2) * (THIRD / 2));
export const PAST = 0.3;
export const EDGE = Math.PI / (Math.PI + PAST);
export const TABS = [
  { id: 'discover' },
  { id: 'layers' },
  { id: 'messages' },
  { id: 'studio' },
] as const;
export const TOOLS = [
  { id: 'draft', at: 2.5 * THIRD },
  { id: 'capture', at: 1.5 * THIRD },
  { id: 'voice', at: 0.5 * THIRD },
] as const;

const spot = (r: number, a: number) => `${n(ARC + r * Math.cos(a))} ${n(ARC - r * Math.sin(a))}`;
export const third = (at: number) =>
  `path("M${spot(0, 0)}L${spot(ARC, at + THIRD / 2)}A${ARC} ${ARC} 0 0 1 ${spot(ARC, at - THIRD / 2)}Z")`;
