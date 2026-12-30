/* The wave timeline. Every function a frame calls is a worklet.
   Lengths are in points, times in seconds. */

export type WaveType = 'vertical' | 'horizontal' | 'center';
export type RGB = [number, number, number];

export interface Palette {
  colors: RGB[];
  ahead: RGB;
  behind: RGB;
}

export type PaletteName = 'colorful' | 'green' | 'ocean' | 'sunset' | 'mono';

export const PALETTES: Record<PaletteName, Palette> = {
  colorful: {
    colors: [
      [255, 201, 21],
      [126, 196, 255],
      [180, 40, 230],
      [235, 100, 160],
      [255, 176, 122],
      [154, 160, 255],
      [127, 217, 238],
    ],
    ahead: [255, 122, 182],
    behind: [90, 190, 255],
  },
  green: {
    colors: [
      [53, 186, 0],
      [140, 235, 90],
      [0, 196, 110],
      [190, 250, 130],
      [40, 160, 60],
      [110, 225, 160],
      [90, 210, 40],
    ],
    ahead: [196, 255, 120],
    behind: [0, 150, 70],
  },
  ocean: {
    colors: [
      [40, 120, 255],
      [90, 200, 255],
      [20, 80, 200],
      [120, 230, 240],
      [60, 150, 255],
      [150, 180, 255],
      [0, 180, 220],
    ],
    ahead: [150, 230, 255],
    behind: [30, 70, 220],
  },
  sunset: {
    colors: [
      [255, 140, 60],
      [255, 90, 120],
      [255, 200, 80],
      [240, 70, 90],
      [255, 170, 120],
      [220, 90, 200],
      [255, 120, 80],
    ],
    ahead: [255, 220, 120],
    behind: [200, 60, 160],
  },
  mono: {
    colors: [
      [240, 240, 245],
      [200, 205, 215],
      [255, 255, 255],
      [170, 175, 190],
      [225, 228, 235],
      [190, 195, 205],
      [245, 245, 250],
    ],
    ahead: [255, 255, 255],
    behind: [160, 165, 180],
  },
};

const mixRGB = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export function singlePalette(c: RGB): Palette {
  return {
    colors: [c, mixRGB(c, [255, 255, 255], 0.25), c, mixRGB(c, [0, 0, 0], 0.15)],
    ahead: mixRGB(c, [255, 255, 255], 0.45),
    behind: mixRGB(c, [0, 0, 0], 0.3),
  };
}

export type Appearance = 'light' | 'dark';

export const LIGHT_PALETTES: Record<PaletteName, Palette> = {
  colorful: {
    colors: [
      [255, 186, 0],
      [70, 160, 255],
      [180, 40, 230],
      [235, 90, 150],
      [255, 140, 80],
      [120, 110, 255],
      [40, 190, 220],
    ],
    ahead: [235, 90, 150],
    behind: [70, 160, 255],
  },
  green: {
    colors: [
      [53, 186, 0],
      [40, 160, 60],
      [0, 196, 110],
      [90, 210, 40],
      [0, 150, 70],
      [60, 200, 120],
      [70, 180, 20],
    ],
    ahead: [53, 186, 0],
    behind: [0, 150, 70],
  },
  ocean: {
    colors: [
      [40, 120, 255],
      [20, 80, 200],
      [60, 150, 255],
      [0, 140, 220],
      [30, 70, 220],
      [90, 130, 255],
      [0, 160, 230],
    ],
    ahead: [60, 150, 255],
    behind: [30, 70, 220],
  },
  sunset: {
    colors: [
      [255, 140, 60],
      [255, 90, 120],
      [240, 150, 40],
      [240, 70, 90],
      [255, 120, 80],
      [220, 90, 200],
      [235, 100, 60],
    ],
    ahead: [255, 140, 60],
    behind: [200, 60, 160],
  },
  mono: {
    colors: [
      [150, 154, 162],
      [120, 124, 134],
      [175, 178, 186],
      [105, 109, 118],
      [140, 144, 152],
      [165, 168, 176],
      [128, 132, 140],
    ],
    ahead: [175, 178, 186],
    behind: [100, 104, 112],
  },
};

export function lightSinglePalette(c: RGB): Palette {
  return {
    colors: [c, mixRGB(c, [255, 255, 255], 0.1), c, mixRGB(c, [0, 0, 0], 0.15)],
    ahead: c,
    behind: mixRGB(c, [0, 0, 0], 0.3),
  };
}

export function lightPalette(p: Palette): Palette {
  for (const name in PALETTES)
    if (PALETTES[name as PaletteName] === p) return LIGHT_PALETTES[name as PaletteName];
  return p;
}

export const LIGHT = { colour: 0.6, blur: 0.35, trail: 0.5 };

export function lightStyle(s: WaveStyle): WaveStyle {
  const o = { ...s };
  o.strength *= LIGHT.colour;
  o.rimStrength *= LIGHT.colour;
  o.hairlineOpacity *= LIGHT.colour;
  o.gatherGlow *= LIGHT.colour;
  o.blur *= LIGHT.blur;
  o.blurBehind *= LIGHT.trail;
  if (s.palette === PALETTES.mono || s.palette === LIGHT_PALETTES.mono) o.hairlineOpacity = 0;
  o.palette = lightPalette(s.palette);
  return o;
}

export function hexToRgb(hex: string): RGB {
  const v = parseInt(hex.replace('#', ''), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

export interface WaveStyle {
  type: WaveType;
  anticipation: number;
  travel: number;
  launchGap: number;
  linger: number;
  rimFade: number;
  returnSpeed: number;
  easeX1?: number;
  easeY1?: number;
  easeX2?: number;
  easeY2?: number;
  pull: number;
  inhale: number;
  gatherGlow: number;
  gatherDots: number;
  amplitude: number;
  lensWidth: number;
  aberration: number;
  swell: number;
  blur: number;
  blurAhead: number;
  blurBehind: number;
  lead: number;
  tail: number;
  strength: number;
  rimWidth: number;
  rimUnevenness: number;
  rimStrength: number;
  rimSoftness: number;
  cornerRadius: number;
  rimPulse: number;
  hairlineWidth: number;
  hairlineOpacity: number;
  hairlineWhite: number;
  hairlineLinger: number;
  hairlineFade: number;
  orientation: number;
  pressureResponse: number;
  pressureTiming: number;
  pressureDepth: number;
  pressureStrength: number;
  particleCount: number;
  particleSize: number;
  particleReach: number;
  particleFlight: number;
  particleGap: number;
  particleLife: number;
  particleSpread: number;
  palette: Palette;
}

export function defaultStyle(type: WaveType): WaveStyle {
  const base: WaveStyle = {
    type,
    anticipation: 0.5,
    travel: 2.28,
    launchGap: 0,
    linger: -0.35,
    rimFade: 3.03,
    returnSpeed: 1.45,
    pull: 24,
    inhale: 56,
    gatherGlow: 0.33,
    gatherDots: 1,
    amplitude: 34,
    lensWidth: 150,
    aberration: 0.78,
    swell: 22,
    blur: 18,
    blurAhead: 90,
    blurBehind: 240,
    lead: 130,
    tail: 300,
    strength: 0.92,
    rimWidth: 14,
    rimUnevenness: 1,
    rimStrength: 0.82,
    rimSoftness: 343,
    cornerRadius: 62,
    rimPulse: 0.6,
    hairlineWidth: 1.5,
    hairlineOpacity: 0.9,
    hairlineWhite: 0.95,
    hairlineLinger: 0.47,
    hairlineFade: 3,
    orientation: 0.5,
    pressureResponse: 1,
    pressureTiming: 1.8,
    pressureDepth: 1.6,
    pressureStrength: 1.5,
    particleCount: 64,
    particleSize: 1.8,
    particleReach: 150,
    particleFlight: 30,
    particleGap: 24,
    particleLife: 2.19,
    particleSpread: 1,
    palette: PALETTES.colorful,
  };
  if (type !== 'center') return base;
  return {
    ...base,
    anticipation: 0.25,
    travel: 3.43,
    rimFade: 2.51,
    hairlineLinger: 0.96,
    strength: 0.6,
    rimStrength: 0.6,
    aberration: 0,
    gatherGlow: 0,
    gatherDots: 0,
    particleCount: 89,
    particleLife: 3.93,
    particleSpread: 0.64,
    palette: PALETTES.green,
    cornerRadius: 48,
    pull: 14.4,
    inhale: 33.6,
    amplitude: 20.4,
    lensWidth: 90,
    swell: 13.2,
    blur: 10.8,
    blurAhead: 54,
    blurBehind: 144,
    lead: 78,
    tail: 180,
    rimSoftness: 205.8,
    particleReach: 90,
    particleFlight: 18,
    particleGap: 11,
  };
}

export function duration(s: WaveStyle): number {
  'worklet';
  return (
    s.anticipation +
    Math.max(
      s.travel * 0.6,
      s.linger + s.rimFade,
      s.linger + s.hairlineLinger + s.hairlineFade,
      s.particleLife,
    )
  );
}

function bezierPart(s: number, a: number, c: number): number {
  'worklet';
  const r = 1 - s;
  return 3 * r * r * s * a + 3 * r * s * s * c + s * s * s;
}

export function bezierAt(x1: number, y1: number, x2: number, y2: number, x: number): number {
  'worklet';
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const s = (lo + hi) / 2;
    if (bezierPart(s, x1, x2) < x) lo = s;
    else hi = s;
  }
  return bezierPart((lo + hi) / 2, y1, y2);
}

export function smooth(a: number, b: number, x: number): number {
  'worklet';
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Point {
  x: number;
  y: number;
}

export interface Front {
  ox: number;
  oy: number;
  tilt: number;
  spine: number;
  radius: number;
  moved: number;
  squash: number;
  time: number;
  energy: number;
  swell: number;
  width: number;
  height: number;
  gravity: number;
  glow: number;
  clearRadius: number;
  hairClearRadius: number;
  rim: number;
  sparkle: number;
  flying: number;
  launched: boolean;
  hasCleared: boolean;
  ring: boolean;
  sideways: boolean;
  hold: number;
  launchRadius: number;
  span: number;
  gatheredGlow: number;
  clearStart: number;
  clearEnd: number;
}

export const COVER_ZONE = 60;
const ARC_SQUASH = 1.4;
const RELEASE = 0.22;
const GATHERED_GLOW = 0.5;
const OVERSHOOT = 100;
const MAX_TILT = 0.45;
const SETTLE_START = 0.2;
const SETTLE_END = 0.55;

export function waveFront(
  progress: number,
  source: Rect,
  width: number,
  height: number,
  style: WaveStyle,
  focus: Point | null,
): Front {
  'worklet';
  const dur = duration(style);
  const t = Math.min(Math.max(progress, 0), 1) * dur;
  const sinceLaunch = t - style.anticipation;
  const gathered = smooth(0, Math.max(style.anticipation, 0.001), t);
  const x = Math.min(Math.max(sinceLaunch / style.travel, 0), 1);
  const moved = bezierAt(
    Math.min(Math.max(style.easeX1 ?? 0.22, 0), 1),
    style.easeY1 ?? 1,
    Math.min(Math.max(style.easeX2 ?? 0.36, 0), 1),
    style.easeY2 ?? 1,
    x,
  );

  const ring = style.type === 'center';
  const sideways = style.type === 'horizontal';
  const fullSquash = ring ? 1 : ARC_SQUASH;
  const midX = source.x + source.w / 2;
  const midY = source.y + source.h / 2;
  const startRadius = Math.min(source.w, source.h) / 2;
  const length = sideways ? source.h : source.w;
  const startSpine = ring ? 0 : Math.max(0, length / 2 - startRadius);
  const turned = sideways ? Math.PI / 2 : 0;
  const ax = Math.cos(turned);
  const ay = Math.sin(turned);

  let lean = 0;
  if (!ring && focus) {
    const off = sideways ? focus.y - midY : focus.x - midX;
    lean = Math.min(Math.max(off / Math.max(length / 2, 1), -1), 1);
  }
  const fullShift = ((lean * length) / 2) * style.orientation;
  const fullLean = lean * style.orientation * MAX_TILT;
  const fullTilt = turned + fullLean;
  const opening = smooth(0, 0.45, moved);

  const cs = Math.cos(fullTilt);
  const sn = Math.sin(fullTilt);
  let reach = 0;
  for (let i = 0; i < 4; i++) {
    const dx = (i & 1 ? width : 0) - midX - fullShift * ax;
    const dy = (i & 2 ? height : 0) - midY - fullShift * ay;
    reach = Math.max(reach, Math.hypot((cs * dx + sn * dy) * fullSquash, -sn * dx + cs * dy));
  }
  const crossed = reach + (style.swell + COVER_ZONE) * fullSquash;
  const settling = 1 - smooth(SETTLE_START, SETTLE_END, x);
  const launchRadius = startRadius + Math.max(style.launchGap, 0);
  const radius =
    sinceLaunch < 0
      ? launchRadius + style.inhale * (1 - gathered)
      : launchRadius + (crossed + OVERSHOOT - launchRadius) * moved;
  const gatheredGlow = Math.min(GATHERED_GLOW * Math.max(style.gatherGlow, 0), 1);
  const clearStart = startRadius - style.rimSoftness;
  const clearEnd = reach + (style.rimSoftness + style.swell) * fullSquash;
  const facing = smooth(0, 0.1, moved);
  return {
    ox: midX + fullShift * facing * ax,
    oy: midY + fullShift * facing * ay,
    tilt: turned + fullLean * facing,
    spine: startSpine * (1 - opening),
    radius,
    moved,
    squash: 1 + (fullSquash - 1) * smooth(0, 0.5, moved),
    time: t,
    energy: smooth(0, 0.05, x) * settling,
    swell: style.swell * smooth(0, 0.3, moved),
    width,
    height,
    gravity: style.pull * gathered * (1 - smooth(0, RELEASE, sinceLaunch)),
    glow:
      sinceLaunch < 0
        ? gatheredGlow * gathered
        : (gatheredGlow + (1 - gatheredGlow) * smooth(0, 0.07, x)) * settling,
    clearRadius:
      clearStart +
      (clearEnd - clearStart) *
        bezierAt(0.42, 0, 0.58, 1, (sinceLaunch - style.linger) / Math.max(style.rimFade, 0.01)),
    hairClearRadius:
      clearStart +
      (clearEnd - clearStart) *
        bezierAt(
          0.42,
          0,
          0.58,
          1,
          (sinceLaunch - style.linger - style.hairlineLinger) / Math.max(style.hairlineFade, 0.01),
        ),
    rim: style.rimStrength * smooth(0, 0.1, x) * (1 - smooth(0.9, 1, t / dur)),
    sparkle: smooth(0, Math.max(style.anticipation, 0.001) * 0.35, t),
    flying: Math.max(sinceLaunch, 0),
    launched: sinceLaunch > 0,
    hasCleared: radius > crossed,
    ring,
    sideways,
    hold: ring ? startRadius : 0,
    launchRadius,
    span: crossed + OVERSHOOT - launchRadius,
    gatheredGlow,
    clearStart,
    clearEnd,
  };
}

export const LUMPS = 7;

function lumpHash(i: number, a: number, b: number): number {
  'worklet';
  const v = Math.sin(i * a + b) * 43758.5453;
  return v - Math.floor(v);
}

export function rimLumps(
  time: number,
  width: number,
  height: number,
  cornerRadius: number,
  pulse: number,
  out: number[],
  at: number,
): void {
  'worklet';
  const ex = Math.max(width / 2 - cornerRadius, 0);
  const ey = Math.max(height / 2 - cornerRadius, 0);
  const perimeter = 4 * (ex + ey + 0.5 * Math.PI * cornerRadius);
  for (let i = 0; i < LUMPS; i++) {
    const a = lumpHash(i, 12.9898, 1.3);
    const b = lumpHash(i, 78.233, 4.1);
    const c = lumpHash(i, 39.425, 2.7);
    const breath = (0.25 + 0.3 * pulse) * Math.sin(time * (1.1 + 1.2 * a) * (1 + pulse) + i * 2.4);
    out[at + i * 3] =
      (perimeter * (i + 0.35 * a)) / LUMPS + time * (-22 + 44 * b) * (1 + 2 * pulse);
    out[at + i * 3 + 1] = (perimeter / LUMPS) * (0.2 + 0.25 * c);
    out[at + i * 3 + 2] = (0.2 + 2.6 * b) * (1 + breath);
  }
}

const FAN = 0.22;
const BOW = 0.3;

function pHash(i: number, n: number, salt: number): number {
  'worklet';
  const v = Math.sin(i * 12.9898 + n * 78.233 + salt * 37.719) * 43758.5453;
  return v - Math.floor(v);
}

export const PARTICLE_STRIDE = 14;

export function makeParticles(style: WaveStyle): number[] {
  const out: number[] = [];
  for (let k = 0; k < Math.round(style.particleCount); k++) {
    const i = k + 1;
    const scatter = (step: number) => (i * step) % 1;
    const small = scatter(0.5497004779);
    out.push(
      i,
      (scatter(0.7548776662) * 2 - 1) * 0.92,
      scatter(0.7548776662) * 2 * Math.PI,
      0.35 + 0.72 * Math.sqrt(scatter(0.8191725134)),
      15 + 50 * scatter(0.6710436067),
      3 + 11 * scatter(0.4142135624),
      2.5 + 3.5 * scatter(0.7320508076),
      8 + 12 * scatter(0.2360679775),
      scatter(0.6180339887) * 2 * Math.PI,
      style.particleLife * (0.4 + 0.6 * scatter(0.6457513111)),
      style.particleSize * (0.55 + 0.45 * small * small),
      0.3 + 0.7 * scatter(0.6055512755),
      0.16 + 0.14 * scatter(0.1231056256),
      scatter(0.472135955),
    );
  }
  return out;
}

export function particleSpots(
  dots: number[],
  front: Front,
  source: Rect,
  style: WaveStyle,
  out: number[],
): number {
  'worklet';
  const n = Math.floor(dots.length / PARTICLE_STRIDE);
  const spread = Math.min(Math.max(style.particleSpread, 0), 1);
  const midX = source.x + source.w / 2;
  const midY = source.y + source.h / 2;
  for (let k = 0; k < n; k++) {
    const o = k * PARTICLE_STRIDE;
    const index = dots[o];
    const column = dots[o + 1];
    const heading = dots[o + 2];
    const pace = dots[o + 3];
    const drift = dots[o + 4];
    const sway = dots[o + 5];
    const swayRate = dots[o + 6];
    const twinkleRate = dots[o + 7];
    const phase = dots[o + 8];
    const life = dots[o + 9];
    const brightness = dots[o + 11];
    const hop = dots[o + 12];
    const hopOffset = dots[o + 13];
    const twinkle = 0.5 + 0.5 * Math.sin(front.time * twinkleRate + phase);
    const glint = brightness * (0.7 + 0.3 * twinkle);
    let x = 0;
    let y = 0;
    let a = 0;
    if (!front.launched) {
      const hops = front.time / hop + hopOffset;
      const count = Math.floor(hops);
      const along = hops - count;
      const hopping = smooth(0, 0.25, along) * (1 - smooth(0.55, 1, along));
      const ending = 1 - smooth(style.anticipation * 0.75, style.anticipation, front.time);
      a = front.sparkle * hopping * ending * glint * style.gatherDots;
      if (front.ring) {
        const angle = pHash(index, count, 1) * 2 * Math.PI;
        const nearest = Math.min(source.w, source.h) / 2 + style.particleGap + style.particleFlight;
        const away = nearest + Math.max(style.particleReach - nearest, 0) * pHash(index, count, 2);
        const d = away - style.particleFlight * along * along;
        x = midX + Math.cos(angle) * d;
        y = midY + Math.sin(angle) * d;
      } else {
        const half = (front.sideways ? source.h : source.w) / 2;
        const face = (front.sideways ? source.w : source.h) / 2;
        const across = (pHash(index, count, 1) * 2 - 1) * (half + 24);
        const nearest = style.particleGap + style.particleFlight;
        const away = nearest + Math.max(style.particleReach - nearest, 0) * pHash(index, count, 2);
        const corner = Math.min(source.w, source.h) / 2;
        const far = face + away;
        const landing = Math.min(Math.max(across, -half + corner), half - corner);
        const startX = front.sideways ? midX + far : midX + across;
        const startY = front.sideways ? midY + across : midY - far;
        const dx = (front.sideways ? midX + face : midX + landing) - startX;
        const dy = (front.sideways ? midY + landing : midY - face) - startY;
        const len = Math.max(Math.hypot(dx, dy), 1);
        const travelled = style.particleFlight * along * along;
        x = startX + (dx / len) * travelled;
        y = startY + (dy / len) * travelled;
      }
    } else {
      const burning = 1 - smooth(life * 0.55, life, front.flying);
      a = burning * glint;
      const swaying =
        sway * Math.sin(swayRate * front.flying + phase) * Math.min(front.flying / 0.25, 1);
      if (front.ring) {
        const edge = Math.min(source.w, source.h) / 2;
        const d = edge + ((front.radius - edge) * pace + drift * front.flying) * spread;
        const dx = Math.cos(heading);
        const dy = Math.sin(heading);
        x = front.ox + dx * d - dy * swaying;
        y = front.oy + dy * d + dx * swaying;
      } else {
        const start = Math.min(source.w, source.h) / 2;
        const widening = 1 + FAN * front.moved * pace * spread;
        const xx = ((column * (front.sideways ? source.h : source.w)) / 2) * widening + swaying;
        const h =
          (start + (front.radius - start) * pace * spread) * (1 - BOW * column * column) +
          drift * front.flying * spread;
        const cs = Math.cos(front.tilt);
        const sn = Math.sin(front.tilt);
        x = front.ox + cs * xx + sn * h;
        y = front.oy + sn * xx - cs * h;
      }
    }
    out[k * 3] = x;
    out[k * 3 + 1] = y;
    out[k * 3 + 2] = a;
  }
  return n;
}

export function toOklab(c: RGB): [number, number, number] {
  const lin = (v: number) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  const r = lin(c[0]);
  const g = lin(c[1]);
  const b = lin(c[2]);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
