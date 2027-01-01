import type { Roll, SheetFrame } from './types';

export interface Shot extends SheetFrame {
  number: number;
  roll: Roll;
  kept: boolean;
}

export const shotsOf = (rolls: Roll[]): Shot[] =>
  rolls
    .flatMap((roll) =>
      roll.frames.map((frame, index) => ({ ...frame, roll, kept: index === roll.kept })),
    )
    .map((shot, index) => ({ ...shot, number: index + 1 }));

export const weekOf = (time: number) => Math.floor((time / 864e5 + 3) / 7);

export function pickOfWeek(shots: Shot[], time: number) {
  const kept = shots.filter((shot) => shot.kept);
  return kept[(weekOf(time) + 2) % kept.length]?.number ?? 1;
}

export const spot = ([x, y]: [number, number] = [0.5, 0.5]) => `${x * 100}% ${y * 100}%`;

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function zoom(
  cell: Box,
  stage: { width: number; height: number },
  shape: number,
  [x, y]: [number, number] = [0.5, 0.5],
) {
  const width = Math.max(stage.width, stage.height * shape);
  const height = width / shape;
  const small = Math.max(cell.width, cell.height * shape);
  const scale = small / width;
  const spare = { x: small - cell.width, y: small / shape - cell.height };
  const cut = { x: spare.x / scale, y: spare.y / scale };
  return {
    width,
    height,
    scale,
    x: cell.x - spare.x * x + small / 2 - stage.width / 2,
    y: cell.y - spare.y * y + small / shape / 2 - stage.height / 2,
    clip: [cut.y * y, cut.x * (1 - x), cut.y * (1 - y), cut.x * x] as const,
  };
}
