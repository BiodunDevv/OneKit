'use client';

import { type ComponentProps, type CSSProperties, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface SiteFooterProps extends ComponentProps<'footer'> {
  heading: string;
  leftImage?: string;
  rightImage?: string;
  charColor?: string;
  hoverColor?: string;
  hoverCharColor?: string;
  chars?: string;
  columns?: number;
  cellSize?: number;
  fontSize?: number;
  parallax?: number;
  hoverRadius?: number;
  revealed?: boolean;
}

interface Cell {
  col: number;
  row: number;
  char: string;
  until: number;
}

interface Picture {
  cells: Map<string, Cell>;
  rows: number;
}

const LIT = 300;
const SPREAD = 10;

function sample(image: HTMLImageElement, columns: number, chars: string): Picture {
  const rows = Math.max(1, Math.round((columns * image.naturalHeight) / image.naturalWidth));
  const cells = new Map<string, Cell>();
  const sheet = document.createElement('canvas');
  sheet.width = columns;
  sheet.height = rows;
  const pen = sheet.getContext('2d', { willReadFrequently: true });
  if (!pen) return { cells, rows };
  pen.drawImage(image, 0, 0, columns, rows);
  const { data } = pen.getImageData(0, 0, columns, rows);
  const empty = chars.lastIndexOf('.');
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const at = (row * columns + col) * 4;
      const [r = 255, g = 255, b = 255] = data.subarray(at, at + 3);
      const light = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
      const pick = Math.min(chars.length - 1, Math.floor((1 - light) * chars.length));
      const char = chars[pick];
      if (pick > empty && char) cells.set(`${col},${row}`, { col, row, char, until: 0 });
    }
  }
  return { cells, rows };
}

function light(cells: Map<string, Cell>, first: Cell, now: number) {
  first.until = now + LIT;
  const lit = new Set([first]);
  let here = first;
  const steps = Math.floor(Math.random() * SPREAD) + 1;
  for (let step = 0; step < steps; step += 1) {
    const near: Cell[] = [];
    for (let y = -1; y <= 1; y += 1) {
      for (let x = -1; x <= 1; x += 1) {
        const cell = cells.get(`${here.col + x},${here.row + y}`);
        if (cell && !lit.has(cell)) near.push(cell);
      }
    }
    const next = near[Math.floor(Math.random() * near.length)];
    if (!next) return;
    next.until = now + LIT + step * 10;
    lit.add(next);
    here = next;
  }
}

function drawer(
  canvas: HTMLCanvasElement,
  picture: Picture,
  { columns, cellSize, fontSize }: { columns: number; cellSize: number; fontSize: number },
) {
  const pen = canvas.getContext('2d');
  const { cells, rows } = picture;
  let ink = '';
  let glow = '';
  let on = '';
  let scale = 1;
  let base = 0;
  const fit = () => {
    if (!pen || !canvas.clientWidth) return;
    const look = getComputedStyle(canvas);
    ink = look.color;
    glow = look.borderTopColor;
    on = look.outlineColor;
    const full = columns * cellSize;
    scale = Math.min(2, (canvas.clientWidth * Math.min(devicePixelRatio, 2)) / full);
    canvas.width = Math.round(full * scale);
    canvas.height = Math.round(rows * cellSize * scale);
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.font = `${fontSize}px monospace`;
    pen.textAlign = 'center';
    const size = pen.measureText('X');
    base = cellSize / 2 + (size.actualBoundingBoxAscent - size.actualBoundingBoxDescent) / 2;
  };
  const paint = (cell: Cell, now: number) => {
    if (!pen) return;
    const x = cell.col * cellSize;
    const y = cell.row * cellSize;
    pen.clearRect(x, y, cellSize, cellSize);
    const lit = cell.until > now;
    if (lit) {
      pen.fillStyle = glow;
      pen.fillRect(x, y, cellSize, cellSize);
    }
    pen.fillStyle = lit ? on : ink;
    pen.fillText(cell.char, x + cellSize / 2, y + base);
  };
  const all = () => {
    fit();
    for (const cell of cells.values()) paint(cell, performance.now());
  };
  const point = (x: number, y: number, radius: number, now: number) => {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return false;
    const col = ((x - box.left) / box.width) * columns;
    const row = ((y - box.top) / box.height) * rows;
    if (col < -radius || row < -radius || col > columns + radius || row > rows + radius)
      return false;
    let best: Cell | undefined;
    let least = radius;
    for (const cell of cells.values()) {
      const gap = Math.hypot(col - cell.col, row - cell.row);
      if (gap <= least) {
        least = gap;
        best = cell;
      }
    }
    if (best) light(cells, best, now);
    return Boolean(best);
  };
  const step = (now: number) => {
    let more = false;
    for (const cell of cells.values()) {
      if (!cell.until) continue;
      paint(cell, now);
      if (cell.until > now) more = true;
      else cell.until = 0;
    }
    return more;
  };
  return { all, point, step };
}

export function SiteFooter({
  heading,
  leftImage,
  rightImage,
  charColor = 'color-mix(in oklab, var(--ember-via) 60%, var(--background))',
  hoverColor = 'var(--ember-via)',
  hoverCharColor = 'var(--background)',
  chars = '........:::=+xX0369#',
  columns = 80,
  cellSize = 20,
  fontSize = 18,
  parallax = 20,
  hoverRadius = 8,
  revealed,
  className,
  children,
  ...props
}: SiteFooterProps) {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const shown = revealed ?? seen;
  const pictures = [leftImage, rightImage];

  useEffect(() => {
    const node = root.current;
    if (!node || revealed !== undefined) return;
    if (!window.IntersectionObserver) {
      setSeen(true);
      return;
    }
    const watch = new IntersectionObserver(([entry]) => entry && setSeen(entry.isIntersecting), {
      threshold: 0.35,
    });
    watch.observe(node);
    return () => watch.disconnect();
  }, [revealed]);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hands = [...node.querySelectorAll<HTMLCanvasElement>('canvas')];
    const drawn: ReturnType<typeof drawer>[] = [];
    let gone = false;
    let frame = 0;
    const goal = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };

    for (const canvas of hands) {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => {
        if (gone) return;
        const picture = sample(image, columns, chars);
        canvas.style.aspectRatio = `${columns} / ${picture.rows}`;
        const hand = drawer(canvas, picture, { columns, cellSize, fontSize });
        hand.all();
        drawn.push(hand);
      };
      image.src = (canvas.dataset.side === 'left' ? leftImage : rightImage) ?? '';
    }

    const again = () => {
      for (const hand of drawn) hand.all();
    };
    const sizes = new ResizeObserver(again);
    sizes.observe(node);
    const theme = new MutationObserver(again);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-theme', 'data-surface', 'data-preset'],
    });

    let before = 0;
    const run = (now: number) => {
      const pull = 1 - Math.exp(-(before ? Math.min(50, now - before) : 16) / 325);
      before = now;
      let more = false;
      for (const hand of drawn) more = hand.step(now) || more;
      at.x += (goal.x - at.x) * pull;
      at.y += (goal.y - at.y) * pull;
      if (Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) > 0.05) more = true;
      hands.forEach((canvas) => {
        const way = canvas.dataset.side === 'left' ? 1 : -1;
        canvas.style.transform = `translate3d(${at.x * way}px, ${-at.y}px, 0) scale(${1 + parallax / 100})`;
      });
      frame = more ? requestAnimationFrame(run) : 0;
      if (!more) before = 0;
    };
    const move = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      if (still || !box.width || event.pointerType === 'touch') return;
      goal.x = ((event.clientX - box.left) / box.width - 0.5) * parallax * 2;
      goal.y = ((event.clientY - box.top) / box.height - 0.5) * parallax * 2;
      const now = performance.now();
      for (const hand of drawn) hand.point(event.clientX, event.clientY, hoverRadius, now);
      if (!frame) frame = requestAnimationFrame(run);
    };
    node.addEventListener('pointermove', move, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      theme.disconnect();
      node.removeEventListener('pointermove', move);
    };
  }, [leftImage, rightImage, columns, cellSize, fontSize, chars, parallax, hoverRadius]);

  const letters = Array.from(heading);
  const middle = (letters.length - 1) / 2;

  return (
    <footer
      ref={root}
      data-slot="site-footer"
      data-revealed={shown}
      className={cn(
        'group/footer relative flex min-h-[28rem] w-full flex-col justify-between overflow-hidden bg-background text-foreground [container-type:inline-size]',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-between"
      >
        {pictures.map((src, side) => (
          <div
            key={side ? 'right' : 'left'}
            className={cn(
              'w-2/5 min-w-[130px] transition-transform duration-400 ease-[cubic-bezier(0.32,0,0.67,0)] group-data-[revealed=true]/footer:translate-x-0 group-data-[revealed=true]/footer:duration-1000 group-data-[revealed=true]/footer:ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none',
              side ? 'translate-x-[125%]' : '-translate-x-[125%]',
            )}
          >
            {src ? (
              <canvas
                data-side={side ? 'right' : 'left'}
                className="block w-full scale-120"
                style={{ color: charColor, borderColor: hoverColor, outlineColor: hoverCharColor }}
              />
            ) : null}
          </div>
        ))}
      </div>
      <div className="relative w-full p-8">{children}</div>
      <h2 className="relative -mb-[0.05em] flex items-end justify-center p-8 font-medium text-[clamp(2rem,13cqw,11rem)] leading-none tracking-tight">
        <span className="sr-only">{heading}</span>
        <span aria-hidden="true" className="overflow-hidden pb-[0.15em]">
          {letters.map((letter, at) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: Letters repeat and never move.
              key={at}
              className="inline-block translate-y-[125%] whitespace-pre transition-transform delay-(--out) duration-400 ease-[cubic-bezier(0.32,0,0.67,0)] group-data-[revealed=true]/footer:translate-y-0 group-data-[revealed=true]/footer:delay-(--in) group-data-[revealed=true]/footer:duration-1000 group-data-[revealed=true]/footer:ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none"
              style={
                {
                  '--in': `${Math.abs(at - middle) * 40}ms`,
                  '--out': `${Math.abs(at - middle) * 10}ms`,
                } as CSSProperties
              }
            >
              {letter}
            </span>
          ))}
        </span>
      </h2>
    </footer>
  );
}
