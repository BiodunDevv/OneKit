export const clamp = (x: number, low = 0, high = 1) => Math.max(low, Math.min(high, x));

export function smooth(t: number) {
  const n = clamp(t);
  return n * n * (3 - 2 * n);
}

const MAX_LEAN = 74;
const MAX_RISE = 1.06;

export function filterHalfWidth(vertical: boolean) {
  return vertical ? 170 : 300;
}

const liftAt = (progress: number) => clamp(progress, 0, MAX_RISE) ** 2;

export function rowCenter(x: number, vertical: boolean) {
  const half = filterHalfWidth(vertical);
  return clamp(x, half, 1000 - half);
}

export function filterOvershoot(progress: number, vertical: boolean) {
  return Math.max(0, liftAt(progress) - 1) * (vertical ? 162 : 115);
}

export function surfacePaths(
  x: number,
  lag: number,
  row: number,
  progress: number,
  vertical: boolean,
) {
  const lift = liftAt(progress);
  const roll = smooth((lift - 0.1) / 0.46);
  const spread = smooth((lift - 0.38) / 0.62);
  const lean = MAX_LEAN * Math.tanh((lag - x) / MAX_LEAN) * roll;
  const tip = x + lean;
  const waist = (63 - 45 * roll) * (1 + 0.2 * (Math.abs(lean) / MAX_LEAN));
  const half = filterHalfWidth(vertical);
  const radius = vertical ? 48 : 55;
  const round = radius * (0.55 + 0.45 * spread);
  const depth = vertical ? 265 : 170;
  const cap = tip + (rowCenter(row, vertical) - tip) * spread;
  const joint = (x + tip) / 2;
  const neckAt = (y: number) => joint + lean * 0.5 * ((y - 30) / 30);

  const side = (sign: number) => {
    const wall = (y: number) => neckAt(y) + sign * waist;
    const reach = Math.max(0, (cap - wall(60)) * sign + (half - round) * spread);
    const shoulder = wall(60) + sign * Math.min(reach, 70 * spread);
    const corner = wall(60) + sign * reach;
    const crest = tip + (corner - tip) * Math.sqrt(spread);
    const mix = (a: number, b: number) => a + (b - a) * roll;
    const room = sign < 0 ? x - 90 : 910 - x;
    const point = (dx: number, dy: number, endX: number, endY: number) =>
      `${mix(x + sign * dx * clamp(room / 95), endX)} ${170 - lift * mix(dy, endY)}`;
    const foot = x + sign * Math.min(room, 92);
    const points = [
      point(95, 0, foot, 0),
      point(79, 0, wall(0) + (foot - wall(0)) * 0.42, 0),
      point(71, 12, wall(14), 14),
      point(63, 30, wall(30), 30),
      point(56, 46, wall(46), 46),
      point(51, 67, wall(60) + (shoulder - wall(60)) * 0.42, 60),
      point(45, 87, shoulder, 60),
      point(36, 117, corner, 60),
      point(30, 137, corner + sign * round * 0.55, 60),
      point(27, 145, corner + sign * round, 60 + radius * 0.45),
      point(22, 153, corner + sign * round, 60 + radius),
      point(22, 153, corner + sign * round, depth - radius),
      point(16, 163, corner + sign * round, depth - radius * 0.45),
      point(9, 170, corner + sign * round * 0.55, depth),
      point(0, 170, crest, depth),
    ];
    if (sign > 0) points.reverse();
    const segment = (i: number) => `L${points[i]} C${points.slice(i + 1, i + 4).join(' ')}`;
    return sign < 0
      ? `L${points[0]} C${points.slice(1, 7).join(' ')} ${segment(7)} ${segment(11)}`
      : `${segment(0)} ${segment(4)} L${points[8]} C${points.slice(9).join(' ')}`;
  };
  const bar = 'H910a90 90 0 0 1 0 180H90a90 90 0 0 1 0-180Z';
  const shape = `M90 170${lift ? side(-1) + side(1) : ''}${bar}`;

  return { shape };
}
