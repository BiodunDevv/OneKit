export type AvatarBody =
  | 'pebble'
  | 'burst'
  | 'egg'
  | 'orb'
  | 'cushion'
  | 'bean'
  | 'pear'
  | 'gumdrop'
  | 'wobble'
  | 'onigiri'
  | 'capsule'
  | 'cookie'
  | 'cup';

export type AvatarPalette =
  'ember' | 'clay' | 'gold' | 'teal' | 'leaf' | 'sun' | 'rose' | 'ocean' | 'mint' | 'ice';

export type AvatarAccessory =
  'none' | 'scarf' | 'wings' | 'party-hat' | 'bow-tie' | 'horns' | 'halo';

export interface AvatarConfig {
  accessory: AvatarAccessory;
  body: AvatarBody;
  palette: AvatarPalette;
}

export type Tones = readonly [string, string, string, string];
export type Box = readonly [number, number, number, number];

interface Palette {
  eye: string;
  tones: Tones;

  trim: Tones;
}

export interface BodyShape {
  box: Box;
  d: string;

  face: readonly [number, number];

  halfAt: (y: number) => number;

  topAt: (x: number) => number;
}

function tones(base: string): Tones {
  return [
    `color-mix(in oklab, ${base} 72%, black)`,
    base,
    `color-mix(in oklab, ${base} 62%, white)`,
    `color-mix(in oklab, ${base} 18%, white)`,
  ];
}

const ember = tones('var(--ember-via)');
const deep = tones('var(--ember-from)');
const gold = tones('var(--ember-to)');
const teal = tones('color-mix(in oklab, var(--primary) 65%, var(--ember-to))');
const leaf = tones('color-mix(in oklab, var(--ember-from) 55%, var(--primary))');
const sun = tones('color-mix(in oklab, var(--ember-to) 60%, var(--ember-via))');
const rose = tones('var(--destructive)');
const ocean = tones('color-mix(in oklab, var(--info) 88%, white)');
const mint = tones('color-mix(in oklab, var(--success) 72%, white)');
const ice = tones('color-mix(in oklab, var(--info) 48%, white)');

export const PALETTES: Record<AvatarPalette, Palette> = {
  ember: { eye: 'white', tones: ember, trim: teal },
  clay: { eye: 'white', tones: deep, trim: gold },
  gold: { eye: 'black', tones: gold, trim: deep },
  teal: { eye: 'white', tones: teal, trim: ember },
  leaf: { eye: 'white', tones: leaf, trim: sun },
  sun: { eye: 'black', tones: sun, trim: teal },
  rose: { eye: 'white', tones: rose, trim: gold },
  ocean: { eye: 'white', tones: ocean, trim: ember },
  mint: { eye: 'black', tones: mint, trim: rose },
  ice: { eye: 'black', tones: ice, trim: gold },
};

type Point = readonly [number, number];

const TAU = Math.PI * 2;
const STEPS = 112;
const CENTER = 100;

const trace = (at: (angle: number) => Point): Point[] =>
  Array.from({ length: STEPS }, (_, index) => at((index / STEPS) * TAU));

const blob = (
  halfWidth: number,
  halfHeight: number,
  power: number,
  taper: number,
  centerY: number,
) =>
  trace((angle) => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = Math.sign(cos) * Math.abs(cos) ** (2 / power);
    const y = Math.sign(sin) * Math.abs(sin) ** (2 / power);
    return [CENTER + halfWidth * x * (1 + taper * y), centerY + halfHeight * y];
  });

const radial = (centerY: number, radiusAt: (angle: number) => number) =>
  trace((angle) => {
    const radius = radiusAt(angle);
    return [CENTER + radius * Math.cos(angle), centerY + radius * Math.sin(angle)];
  });

export const round = (value: number) => Math.round(value * 100) / 100;

const middle = (from: Point, to: Point) =>
  `${((from[0] + to[0]) / 2).toFixed(2)} ${((from[1] + to[1]) / 2).toFixed(2)}`;

const toPath = (points: Point[]) => {
  let path = `M${middle(points.at(-1) ?? points[0]!, points[0]!)}`;
  for (const [index, point] of points.entries()) {
    const next = points[(index + 1) % points.length];
    path += `Q${point[0].toFixed(2)} ${point[1].toFixed(2)} ${middle(point, next!)}`;
  }
  return `${path}Z`;
};

const shape = (points: Point[], face: readonly [number, number]): BodyShape => {
  const xs = points.map(([x]) => round(x));
  const ys = points.map(([, y]) => round(y));
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return {
    box: [left, top, round(Math.max(...xs) - left), round(Math.max(...ys) - top)],
    d: toPath(points),
    face,
    halfAt: (height) =>
      round(
        Math.max(
          ...points.filter(([, y]) => Math.abs(y - height) < 6).map(([x]) => Math.abs(x - CENTER)),
        ),
      ),
    topAt: (column) =>
      round(Math.min(...points.filter(([x]) => Math.abs(x - column) < 6).map(([, y]) => y))),
  };
};

const CUP: BodyShape = {
  box: [48, 46, 104, 122],
  d: 'M58 46H142C149 46 152 50 152 56V62C152 67 149 70 144 70L136 154C135 164 129 168 120 168H80C71 168 65 164 64 154L56 70C51 70 48 67 48 62V56C48 50 51 46 58 46Z',
  face: [-4, 22],
  halfAt: () => 42,
  topAt: () => 46,
};

export const BODIES: Record<AvatarBody, BodyShape> = {
  bean: shape(
    trace((angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const dip = sin < 0 ? 13 * sin * sin * Math.exp(-((cos * 2.2) ** 2)) : 0;
      return [CENTER + 65 * cos, 110 + 58 * sin + dip];
    }),
    [2, 10],
  ),
  burst: shape(
    radial(99, (angle) => 55 + 18.5 * ((1 + Math.cos(8 * (angle + Math.PI / 8))) / 2)),
    [0, 6],
  ),
  capsule: shape(blob(46, 62, 3, 0.02, 106), [0, -4]),
  cookie: shape(
    radial(107, (angle) => 58 + 2.8 * Math.cos(12 * angle)),
    [0, 8],
  ),
  cup: CUP,
  cushion: shape(blob(59, 57, 4, 0.02, 111), [2, 8]),
  egg: shape(blob(56, 66, 2.25, 0.13, 102), [0, -12]),
  gumdrop: shape(blob(58, 60, 2.9, 0.2, 108), [0, 4]),
  onigiri: shape(
    radial(112, (angle) => 57 + 7 * Math.cos(3 * (angle + Math.PI / 2))),
    [0, 12],
  ),
  orb: shape(blob(58, 59, 2.1, 0.03, 109), [2, 6]),
  pear: shape(blob(53, 63, 2.1, 0.3, 105), [0, 4]),
  pebble: shape(blob(67, 60, 2.35, 0.09, 107), [2, 6]),
  wobble: shape(
    radial(108, (angle) => 58 + 4 * Math.cos(3 * angle + 0.6) + 4 * Math.cos(2 * angle - 1)),
    [0, 6],
  ),
};

export const AVATAR_BODIES = [
  'pebble',
  'burst',
  'egg',
  'orb',
  'cushion',
  'bean',
  'pear',
  'gumdrop',
  'wobble',
  'onigiri',
  'capsule',
  'cookie',
  'cup',
] as const satisfies readonly AvatarBody[];

export const AVATAR_PALETTES = [
  'ember',
  'clay',
  'gold',
  'teal',
  'leaf',
  'sun',
  'rose',
  'ocean',
  'mint',
  'ice',
] as const satisfies readonly AvatarPalette[];

export const AVATAR_ACCESSORIES = [
  'none',
  'scarf',
  'wings',
  'party-hat',
  'bow-tie',
  'horns',
  'halo',
] as const satisfies readonly AvatarAccessory[];

const SEEDED_BODIES = 12;
const SEEDED_PALETTES = 7;
const HASH_BASE = 131;
const HASH_PRIME = 1_000_000_007;
const MIX = 48_271;
const MIX_PRIME = 2_147_483_647;
const normalize = (seed: string) => seed.trim().toLowerCase();

export const hashSeed = (seed: string) => {
  let hash = 7;
  for (const character of normalize(seed)) {
    hash = (hash * HASH_BASE + (character.codePointAt(0) ?? 0)) % HASH_PRIME;
  }
  return (hash * MIX) % MIX_PRIME;
};

export const getAvatar = (seed: string): AvatarConfig => {
  const hash = hashSeed(seed);
  const bodies = SEEDED_BODIES;
  const palettes = SEEDED_PALETTES;
  return {
    accessory:
      AVATAR_ACCESSORIES[Math.floor(hash / (bodies * palettes)) % AVATAR_ACCESSORIES.length]!,
    body: AVATAR_BODIES[hash % bodies]!,
    palette: AVATAR_PALETTES[Math.floor(hash / bodies) % palettes]!,
  };
};
