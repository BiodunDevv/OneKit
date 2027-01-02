export function brightness(level: number): number {
  const part = level / 100;
  return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
}

export function contrast(one: number, two: number): number {
  const [low, high] = [brightness(one), brightness(two)].sort((a, b) => a - b) as [number, number];
  return (high + 0.05) / (low + 0.05);
}

export const verdict = (ratio: number) =>
  ratio >= 7 ? 'great' : ratio >= 4.5 ? 'good' : ratio >= 3 ? 'large' : 'bad';

export interface Tick {
  id: string;
  on: boolean;
  saved: boolean;
  waiting: boolean;
}

export const press = (item: Tick): Tick => ({ ...item, on: !item.on, waiting: true });

export const settle = (item: Tick, ok: boolean): Tick =>
  ok ? { ...item, saved: item.on, waiting: false } : { ...item, on: item.saved, waiting: false };
