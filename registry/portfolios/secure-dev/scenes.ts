export type SceneName =
  'hall' | 'keyhole' | 'ajar' | 'stairs' | 'blinds' | 'street' | 'vault' | 'cables' | 'print';

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const soft = (from: number, to: number, value: number) => {
  const part = clamp((value - from) / (to - from));
  return part * part * (3 - 2 * part);
};
const noise = (x: number, y: number) => {
  const seed = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return seed - Math.floor(seed);
};
const part = (value: number) => value - Math.floor(value);

export const scenes: Record<SceneName, (x: number, y: number) => number> = {
  hall: (x, y) => {
    const side = Math.abs(x) * 1.25;
    const up = Math.abs(y + 0.06);
    const near = Math.max(side, up, 0.07);
    const depth = 1 / near;
    const far = soft(0.12, 0.07, near);
    const lamp = part(depth * 0.9);
    if (side > up) {
      const door = part(depth * 0.45) < 0.42 && y + 0.06 > -near * 0.45;
      return clamp((door ? 0.16 : 0.5) * (0.35 + near) + far + (lamp < 0.06 ? 0.3 : 0));
    }
    if (y < -0.06) return clamp(lamp < 0.4 && side < near * 0.42 ? 1 : 0.3 * near + far + 0.1);
    return clamp(0.22 + (lamp < 0.4 ? 0.34 * (1 - side / near) : 0) + far);
  },
  keyhole: (x, y) => {
    const head = Math.hypot(x, y + 0.22);
    const body = y > -0.2 && y < 0.5 && Math.abs(x) < 0.09 + (y + 0.2) * 0.2;
    if (head < 0.22 || body) return clamp(0.82 + (0.3 - Math.abs(x)) * 0.5 - (y > 0.3 ? 0.14 : 0));
    const plate = Math.hypot(x * 1.5, y * 0.86);
    const glow = Math.exp(-Math.max(0, head - 0.22) * 5) * 0.5;
    if (plate > 0.76) return 0.1 + 0.05 * part(y * 22 + Math.sin(x * 4) * 0.6);
    return clamp(0.22 + glow + soft(0.7, 0.76, plate) * 0.5 - y * 0.12);
  },
  ajar: (x, y) => {
    const floor = 0.48;
    const slit = Math.abs(x - 0.06) < 0.07 + (y + 0.8) * 0.015;
    if (y < floor) {
      if (slit && y > -0.74) return 1;
      const glow = Math.exp(-Math.abs(x - 0.06) * 5) * 0.38;
      const edge = x < 0 && x > -0.58 && y > -0.74;
      const line = edge && Math.abs(Math.abs(x + 0.29) - 0.2) < 0.008 ? 0.12 : 0;
      return clamp(0.08 + glow + (edge ? 0.14 : 0) + line);
    }
    const down = y - floor;
    const beam = Math.abs(x - 0.06 + down * 0.55) < 0.08 + down * 0.5;
    return clamp(beam ? 0.95 - down * 0.75 : 0.1 + Math.exp(-Math.abs(x) * 3) * 0.2);
  },
  stairs: (x, y) => {
    const far = Math.hypot(x, y);
    const turn = Math.atan2(y, x) / (Math.PI * 2);
    const wind = part(turn + Math.log(far + 0.02) * 0.55);
    const step = part(turn * 26);
    const rail = wind < 0.055;
    if (far < 0.07) return 1;
    if (rail) return 0.95;
    return clamp((0.14 + step * 0.34 + (1 - wind) * 0.32) * (0.55 + far * 0.7));
  },
  blinds: (x, y) => {
    const slat = part((y + x * 0.1) * 9);
    const sun = Math.exp(-Math.hypot(x - 0.25, y + 0.2) * 2.1);
    const cord = Math.abs(Math.abs(x) - 0.5) < 0.008;
    return clamp(cord ? 0.05 : slat < 0.5 ? 0.3 + sun * 1.1 : 0.06 + sun * 0.34 * slat);
  },
  street: (x, y) => {
    const moon = Math.hypot(x - 0.42, y + 0.66);
    for (let row = 0; row < 3; row++) {
      const wide = 0.34 - row * 0.05;
      const place = Math.floor((x + row * 0.13 + 2) / wide);
      const top = 0.45 - row * 0.3 - noise(place, row + 3) * 0.5;
      if (y < top + 0.18 * (2 - row) - 0.3 || row === 3) continue;
      const across = part((x + row * 0.13 + 2) / wide);
      const col = Math.floor(across * 6);
      const line = Math.floor(y * 15);
      const pane = part(across * 6) > 0.35 && part(y * 15) > 0.45 && col > 0;
      const lit = noise(place * 7 + col, line + row * 31) > 0.66;
      return pane && lit ? 0.95 : 0.06 + row * 0.13 + across * 0.07;
    }
    return moon < 0.13 ? 1 : clamp(0.56 - y * 0.26 - moon * 0.1);
  },
  vault: (x, y) => {
    const far = Math.hypot(x, y);
    const turn = Math.atan2(y, x);
    if (far > 0.86) return 0.1 + 0.1 * clamp(0.5 - y);
    const light = 0.5 + 0.5 * Math.cos(turn + 2.2);
    const spoke = far < 0.44 && Math.abs(Math.sin(turn * 2.5)) * far < 0.035;
    if (far < 0.1 || spoke || Math.abs(far - 0.44) < 0.035) return 0.66 + light * 0.34;
    const bolt = part((turn / (Math.PI * 2)) * 16);
    if (Math.abs(far - 0.7) < 0.045 && Math.abs(bolt - 0.5) < 0.17) return 0.85;
    if (Math.abs(far - 0.82) < 0.02 || Math.abs(far - 0.58) < 0.012) return 0.06;
    return 0.18 + light * 0.36 * (0.6 + far * 0.5);
  },
  cables: (x, y) => {
    let shade = 0.05;
    for (let line = 0; line < 9; line++) {
      const middle = -0.86 + line * 0.215 + Math.sin(x * (1.5 + noise(line, 1)) + line * 1.9) * 0.2;
      const gap = (y - middle) / 0.1;
      if (Math.abs(gap) < 1)
        shade = 0.14 + Math.sqrt(1 - gap * gap) * (0.45 + noise(line, 4) * 0.45);
      if (Math.abs(gap) < 0.16) shade = Math.min(1, shade + 0.2);
    }
    return shade;
  },
  print: (x, y) => {
    const far = Math.hypot(x * 1.34, y);
    if (far > 0.9) return 1;
    const bend = Math.sin(x * 5 + y * 2) * 0.05 + Math.sin(y * 7 - x * 3) * 0.035;
    const loop = Math.hypot(x * 1.5 + bend, (y + 0.1) * (y > -0.1 ? 0.72 : 1.12) + bend);
    const ridge = Math.sin(loop * 74 + Math.sin(x * 9) * 0.9);
    const worn = noise(Math.floor(x * 32), Math.floor(y * 32)) > 0.93 ? 0.4 : 0;
    return clamp(soft(-0.5, 0.35, ridge) + worn + soft(0.8, 0.9, far));
  },
};

export type Ink = [number, number, number];

export const dot = 5;

/** Paints a picture a few rows at a time, so scrolling never has to wait for it. */
export function* paint(name: SceneName, wide: number, tall: number, inks: [Ink, Ink, Ink]) {
  const image = new ImageData(wide, tall);
  const scene = scenes[name];
  const half = Math.min(wide, tall * 0.9) / 2;
  const [dark, ink, paper] = inks;
  const wave = Float32Array.from(
    { length: wide + tall },
    (_, step) => Math.cos(((step / Math.SQRT2) * 2 * Math.PI) / dot) / 4,
  );
  for (let row = 0; row < tall; row++) {
    for (let col = 0; col < wide; col++) {
      const light = scene((col - wide / 2) / half, (row - tall / 2) / half);
      const screen = (wave[col + row] ?? 0) + (wave[Math.abs(col - row)] ?? 0);
      const value = clamp(light + screen * 0.42 * (1 - Math.abs(light - 0.5)));
      const low = value < 0.42;
      const from = low ? dark : ink;
      const to = low ? ink : paper;
      const mix = low ? value / 0.42 : (value - 0.42) / 0.58;
      const spot = (row * wide + col) * 4;
      image.data[spot] = from[0] + (to[0] - from[0]) * mix;
      image.data[spot + 1] = from[1] + (to[1] - from[1]) * mix;
      image.data[spot + 2] = from[2] + (to[2] - from[2]) * mix;
      image.data[spot + 3] = 255;
    }
    if (row % 8 === 7) yield;
  }
  return image;
}
