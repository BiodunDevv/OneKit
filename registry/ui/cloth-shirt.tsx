'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, type PointerEvent, useEffect, useRef } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { token, watchTheme } from '@/registry/lib/theme-watch';
import { cn } from '@/registry/lib/utils';

export const clothShirtMessages = { tug: 'Tug the {print} shirt' };

export interface ClothShirtProps extends Omit<ComponentProps<'button'>, 'children'> {
  print?: string;
  labels?: Partial<typeof clothShirtMessages>;
}

const columns = 38;
const rows = 40;
const stride = columns + 1;

function fabric(element: HTMLCanvasElement, print: string) {
  const sheet = Object.assign(document.createElement('canvas'), { width: 760, height: 800 });
  const context = sheet.getContext('2d');
  if (!context) return sheet;
  context.scale(2, 2);
  const shirt = new Path2D(
    'M145 30 Q190 46 235 30 L310 54 Q322 57 330 75 L376 180 L315 208 L302 181 L310 382 Q190 394 70 382 L78 181 L65 208 L4 180 L50 75 Q58 57 70 54 Z',
  );
  const colour = getComputedStyle(element).color;
  context.fillStyle = colour;
  context.fill(shirt);
  context.clip(shirt);
  context.filter = 'brightness(45%)';
  context.beginPath();
  context.ellipse(190, 26, 45, 38, 0, 0, 7);
  context.fill();
  context.filter = 'none';
  context.globalAlpha = 0.25;
  context.strokeStyle = 'black';
  context.lineWidth = 1;
  context.stroke(shirt);
  for (const x of [0, 380]) {
    context.save();
    context.translate(x, 0);
    if (x) context.scale(-1, 1);
    context.stroke(new Path2D('M72 55 Q55 114 78 181 M4 171 L70 199 M70 374 L190 380'));
    context.restore();
  }
  context.globalAlpha = 1;
  context.fillStyle = token(element, '--primary-foreground');
  context.textAlign = 'center';
  context.font = `900 32px ${getComputedStyle(element).fontFamily}`;
  context.fillText(print, 190, 154, 192);
  const pixels = context.getImageData(0, 0, 760, 800);
  for (let y = 0; y < 800; y++) {
    for (let x = 0; x < 760; x++) {
      const u = (x - 380) / 380;
      const v = y / 800;
      const r = Math.abs(u);
      const shade =
        0.92 +
        0.075 * Math.sin(23 * u + 3 * v) * v +
        0.055 * Math.sin(r * 32 + v * 6) -
        0.24 * Math.exp(-((r - 0.61) ** 2) * 140) -
        0.11 * r +
        0.035 * Math.sin(x * 0.13 + y * 0.014) +
        0.024 * Math.sin(y * 2);
      const i = (y * 760 + x) * 4;
      for (let channel = i; channel < i + 3; channel++) {
        pixels.data[channel] = (pixels.data[channel] ?? 0) * shade;
      }
    }
  }
  context.putImageData(pixels, 0, 0);
  return sheet;
}

type Grab = { down: boolean; kick: boolean; x: number; y: number };

function simulate(canvas: HTMLCanvasElement, print: string, grab: Grab, still: boolean) {
  const context = canvas.getContext('2d');
  if (!context) return;
  let texture = fabric(canvas, print);
  const grid = Array.from({ length: stride * (rows + 1) }, (_, i) => {
    const x = (i % stride) * 10;
    const y = Math.floor(i / stride) * 10;
    return { u: x, v: y, x, y, dx: 0, dy: 0 };
  });
  let frame = 0;
  let held = -1;
  let rest = 0;
  let owed = 0;
  let last = 0;

  const draw = () => {
    context.clearRect(0, 0, 760, 800);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        const k = j * stride + i;
        const a = grid[k]!;
        const b = grid[k + 1]!;
        const c = grid[k + stride]!;
        const ax = (b.x - a.x) / 10;
        const ay = (b.y - a.y) / 10;
        const bx = (c.x - a.x) / 10;
        const by = (c.y - a.y) / 10;
        const slope = Math.max(0.56, Math.min(1.38, 1 + (ax - 1) * 0.52 + bx * 0.32 - ay * 0.17));
        context.setTransform(ax, ay, bx, by, a.x * 2, a.y * 2);
        context.drawImage(texture, i * 20, j * 20, 21, 21, 0, 0, 21, 21);
        if (Math.abs(slope - 1) > 0.035) {
          context.globalCompositeOperation = 'source-atop';
          context.fillStyle = slope < 1 ? 'black' : 'white';
          context.globalAlpha = Math.abs(1 - slope) * 0.45;
          context.fillRect(0, 0, 20, 20);
          context.globalAlpha = 1;
          context.globalCompositeOperation = 'source-over';
        }
      }
    }
    context.resetTransform();
  };

  const advance = () => {
    if (grab.down && held < 0) {
      let nearest = Number.POSITIVE_INFINITY;
      grid.forEach(({ x, y }, i) => {
        const d = (x - grab.x) ** 2 + (y - grab.y) ** 2;
        if (d < nearest) {
          nearest = d;
          held = i;
        }
      });
    }
    if (!grab.down) held = -1;
    let most = 0;
    grid.forEach((p, i) => {
      const { u, v } = p;
      const weight = Math.min(1, Math.max(0, (v - 45) / 180));
      const side = (u - 190) / 190;
      let fx = (u - p.x - weight * side * 9) * 0.055;
      let fy = (v - p.y + weight * (6 + 9 * side * side)) * 0.055;
      for (const h of [i - stride, i + stride, i - 1, i + 1]) {
        const q = grid[h];
        if (!q || Math.abs(q.u - u) > 10) continue;
        fx += 0.27 * (q.x - p.x + p.u - q.u);
        fy += 0.27 * (q.y - p.y + p.v - q.v);
      }
      if (held >= 0 || grab.kick) {
        const target = grid[held] ?? grid[31 * stride + 19]!;
        const pull = 0.64 * Math.exp(-((u - target.u) ** 2 + (v - target.v) ** 2) / 5600);
        fx += pull * ((grab.kick ? 248 : grab.x) - target.u + u - p.x);
        fy += pull * ((grab.kick ? 250 : grab.y) - target.v + v - p.y);
      }
      const free = Math.min(1, Math.max(0, (v - 32) / 48 + Math.abs(side) * 0.22));
      p.dx = (p.dx * 0.85 + fx) * free;
      p.dy = (p.dy * 0.85 + fy) * free;
      most = Math.max(most, Math.abs(p.dx), Math.abs(p.dy));
    });
    for (const p of grid) {
      p.x += p.dx;
      p.y += p.dy;
    }
    grab.kick = false;
    rest = most < 0.04 ? rest + 1 : 0;
  };

  const tick = (now: number) => {
    owed = Math.min(4, owed + (last ? (now - last) / (1000 / 60) : 1));
    last = now;
    while (owed >= 1) {
      advance();
      owed -= 1;
    }
    draw();
    if (rest < 4) frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      last = 0;
    }
  };

  const unwatch = watchTheme(canvas, () => {
    texture = fabric(canvas, print);
    draw();
  });
  draw();

  return {
    wake() {
      rest = 0;
      if (still) return;
      if (!frame) frame = requestAnimationFrame(tick);
    },
    stop() {
      unwatch();
      cancelAnimationFrame(frame);
    },
  };
}

export function ClothShirt({
  print = 'Studio',
  labels,
  className,
  onClick,
  ...props
}: ClothShirtProps) {
  const t = useMessages('clothShirt', clothShirtMessages, labels);
  const still = Boolean(useReducedMotion());
  const canvas = useRef<HTMLCanvasElement>(null);
  const grab = useRef<Grab>({ down: false, kick: false, x: 0, y: 0 });
  const engine = useRef<ReturnType<typeof simulate>>(undefined);

  useEffect(() => {
    if (!canvas.current) return;
    const made = simulate(canvas.current, print, grab.current, still);
    engine.current = made;
    return () => made?.stop();
  }, [print, still]);

  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    grab.current.x = Math.min(380, Math.max(0, ((event.clientX - box.left) * 380) / box.width));
    grab.current.y = Math.min(400, Math.max(0, ((event.clientY - box.top) * 400) / box.height));
    engine.current?.wake();
  };

  return (
    <button
      {...props}
      type="button"
      data-slot="cloth-shirt"
      aria-label={props['aria-label'] ?? t('tug', { print })}
      className={cn(
        'w-80 max-w-full cursor-grab touch-none rounded-2xl text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring enabled:active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        grab.current.down = true;
        move(event);
      }}
      onPointerMove={(event) => {
        if (grab.current.down && event.isPrimary) move(event);
      }}
      onLostPointerCapture={() => {
        grab.current.down = false;
        engine.current?.wake();
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.detail || event.defaultPrevented) return;
        grab.current.kick = true;
        engine.current?.wake();
      }}
    >
      <canvas ref={canvas} className="w-full" width={760} height={800} />
    </button>
  );
}
