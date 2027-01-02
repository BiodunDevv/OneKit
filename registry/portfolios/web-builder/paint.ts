import { mix } from '../shared/mix';

export const inks: Record<string, string> = {
  k: 'var(--ink)',
  w: 'var(--paper)',
  p: 'var(--primary)',
  f: 'var(--primary-foreground)',
  e: 'var(--ember-via)',
  o: mix('ember-via', 'ink', 62),
  i: mix('info', 'paper', 62),
  b: mix('info', 'ink', 74),
  n: mix('info', 'ink', 34),
  g: 'var(--success)',
  l: mix('success', 'paper', 62),
  y: 'var(--warning)',
  c: mix('warning', 'paper', 46),
  s: mix('ember-via', 'paper', 44),
  t: mix('ember-via', 'ink', 50),
  d: mix('ember-via', 'ink', 24),
  m: mix('ink', 'paper', 40),
  q: mix('ink', 'paper', 14),
};

export function paint(wide: number, tall: number, fill = '.') {
  const cells = Array.from({ length: tall }, () => Array<string>(wide).fill(fill));
  const board = {
    box(x: number, y: number, w: number, h: number, ink: string) {
      for (let row = Math.max(0, y); row < Math.min(tall, y + h); row++)
        for (let column = Math.max(0, x); column < Math.min(wide, x + w); column++)
          (cells[row] as string[])[column] = ink;
      return board;
    },
    put(x: number, y: number, rows: string[]) {
      rows.forEach((line, row) => {
        [...line].forEach((ink, column) => {
          if (ink !== '.') board.box(x + column, y + row, 1, 1, ink);
        });
      });
      return board;
    },
    rows: () => cells.map((line) => line.join('')),
  };
  return board;
}

export function pathsOf(rows: string[]) {
  const paths = new Map<string, string>();
  rows.forEach((line, y) => {
    let x = 0;
    while (x < line.length) {
      const ink = line[x] as string;
      let end = x + 1;
      while (line[end] === ink) end++;
      if (ink !== '.') paths.set(ink, `${paths.get(ink) ?? ''}M${x} ${y}h${end - x}v1H${x}z`);
      x = end;
    }
  });
  return [...paths];
}
