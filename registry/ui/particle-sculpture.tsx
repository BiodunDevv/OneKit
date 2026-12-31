'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { watchTheme } from '@/registry/lib/theme-watch';
import { cn } from '@/registry/lib/utils';

export const particleSculptureMessages = {
  label: 'Change shape. Now showing {shape}.',
  butterfly: 'a butterfly',
  bolt: 'a bolt',
  globe: 'a globe',
};

const shapes = ['globe', 'butterfly', 'bolt'] as const;
type Point = [number, number, number];

const part = (x: number) => x - Math.floor(x);

function wing(i: number, u: number, v: number): Point {
  const side = i % 2 ? 1 : -1;
  if (i % 19 === 0) return [side * (0.02 + 0.21 * u), -0.2 - 0.28 * u + 0.055 * Math.sin(u * 3), 0];
  if (i % 23 === 0) return [v * 0.048 - 0.024, u * 0.53 - 0.25, 0];
  const top = i % 5 < 3;
  const a = (top ? -0.97 : 0.12) + (top ? 1.08 : 1.04) * u;
  const edge = top
    ? 0.54 + 0.4 * Math.sin(2.5 * u + 0.15) + 0.025 * Math.sin(u * 38)
    : 0.52 + 0.16 * Math.sin(u * 3.2) + 0.18 * Math.exp(-(((u - 0.87) * 24) ** 2));
  const r = (0.06 + 0.94 * Math.sqrt(v)) * edge;
  return [
    side * (0.04 + Math.cos(a) * r),
    Math.sin(a) * r + (top ? -0.065 : -0.05),
    r * 0.28 + 0.034 * Math.cos(a * 11),
  ];
}

function targets(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const u = part(i * 0.61803399);
    const v = part(i * 0.75487766);
    const a = u * Math.PI * 2;
    const y = v * 2 - 1;
    const r = Math.sqrt(1 - y * y);
    const w = part(i * 0.5698403);
    const bolt: Point =
      i % 2 === 0
        ? [0.165 - 0.47 * v + 0.43 * v * w, -0.8 + 0.86 * v, 0.08 * Math.sin(a)]
        : [-0.165 + 0.47 * v - 0.43 * v * w, 0.8 - 0.86 * v, 0.08 * Math.cos(a)];
    const globe: Point = [0.72 * Math.cos(a) * r, 0.72 * y, 0.72 * Math.sin(a) * r];
    const places = [globe, wing(i, u, v), bolt] as const;
    return { places, at: [...globe] as Point, delay: u * 0.24, seed: w, large: i % 139 === 0 };
  });
}

function mount(canvas: HTMLCanvasElement, density: number, still: boolean, first: number) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const dots = targets(Math.round(Math.min(5000, Math.max(100, density))));
  let shape = first;
  let angle = 0;
  let tilt = 0;
  let clock = 0;
  let frame = 0;
  let last = 0;
  let burst = 0;
  let turn = 0;
  let px = -3;
  let py = -3;
  let ink = getComputedStyle(canvas).color;
  const half = canvas.width / 2;
  context.setTransform(half, 0, 0, half, half, half);
  for (const dot of dots) dot.at = [...dot.places[first]!] as Point;

  const draw = (now: number) => {
    frame = 0;
    const dt = last ? Math.min(0.04, (now - last) / 1000) : 1 / 60;
    last = now;
    clock += dt;
    angle += turn * dt;
    turn *= Math.exp(-5 * dt);
    burst *= Math.exp(-4 * dt);
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    context.clearRect(-1, -1, 2, 2);
    context.fillStyle = ink;
    let moving = Math.abs(turn) > 0.01 || burst > 0.001;
    for (const dot of dots) {
      const target = dot.places[shape]!;
      const amount = still ? 1 : 1 - Math.exp(-7 * Math.max(0, Math.min(dt, clock - dot.delay)));
      for (let j = 0; j < 3; j++) {
        const error = target[j]! - dot.at[j]!;
        if (Math.abs(error) > 0.001 && !still) moving = true;
        dot.at[j]! += error * amount;
      }
      const [x, y, z] = dot.at;
      const depth = z * ca - x * sa;
      const k = 1 / (1 - (depth * ct + y * st) * 0.26);
      let dx = (x * ca + z * sa) * k * 0.92 + burst * Math.sin(dot.seed * 317);
      let dy = (y * ct - depth * st) * k * 0.92 + burst * Math.cos(dot.seed * 823);
      const near = Math.hypot(dx - px, dy - py);
      if (near < 0.24) {
        const push = (0.24 - near) * 2.8;
        dx += (dx - px) * push;
        dy += (dy - py) * push;
      }
      context.globalAlpha = Math.min(0.95, (0.28 + 0.47 * dot.seed) * k);
      context.beginPath();
      context.arc(dx, dy, dot.large ? 0.012 : (0.0023 + dot.seed * 0.0028) * k, 0, Math.PI * 2);
      context.fill();
    }
    if (moving && !still) frame = requestAnimationFrame(draw);
    else last = 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const unwatch = watchTheme(canvas, () => {
    ink = getComputedStyle(canvas).color;
    wake();
  });
  wake();
  return {
    change(next: number) {
      shape = next;
      clock = 0;
      turn = still ? 0 : 1.2;
      angle = 0;
      tilt = 0;
      wake();
    },
    drag(x: number, y: number) {
      angle += x;
      tilt = Math.min(1, Math.max(-1, tilt - y));
      turn = 0;
      wake();
    },
    push(x: number, y: number) {
      if (still) return;
      px = x;
      py = y;
      wake();
    },
    scatter() {
      if (still) return;
      burst = 1.5;
      wake();
    },
    stop() {
      unwatch();
      cancelAnimationFrame(frame);
    },
  };
}

export interface ParticleSculptureProps extends Omit<ComponentProps<'button'>, 'children'> {
  density?: number;
  labels?: Partial<typeof particleSculptureMessages>;
}

export function ParticleSculpture({
  density = 2000,
  labels,
  className,
  onClick,
  onKeyDown,
  ...props
}: ParticleSculptureProps) {
  const t = useMessages('particleSculpture', particleSculptureMessages, labels);
  const still = Boolean(useReducedMotion());
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof mount>>(undefined);
  const [index, setIndex] = useState(0);
  const current = useRef(0);
  const pointer = useRef({ moved: false, x: 0, y: 0 });

  useEffect(() => {
    if (!canvas.current) return;
    const made = mount(canvas.current, density, still, current.current);
    engine.current = made;
    return () => made?.stop();
  }, [density, still]);

  return (
    <button
      {...props}
      type="button"
      data-slot="particle-sculpture"
      aria-label={t('label', { shape: t(shapes[index]!) })}
      className={cn(
        'aspect-square w-96 max-w-full cursor-grab touch-none rounded-full text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring enabled:active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        pointer.current = { moved: false, x: event.clientX, y: event.clientY };
      }}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        const side = Math.min(box.width, box.height);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          const from = pointer.current;
          const x = event.clientX - from.x;
          const y = event.clientY - from.y;
          if (!from.moved && Math.hypot(x, y) < 4) return;
          pointer.current = { moved: true, x: event.clientX, y: event.clientY };
          engine.current?.push(-3, -3);
          engine.current?.drag((x * 4) / side, (y * 4) / side);
        } else if (event.pointerType === 'mouse') {
          engine.current?.push(
            (2 * (event.clientX - box.left) - box.width) / side,
            (2 * (event.clientY - box.top) - box.height) / side,
          );
        }
      }}
      onPointerLeave={() => engine.current?.push(-3, -3)}
      onDoubleClick={() => engine.current?.scatter()}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || (event.detail && pointer.current.moved) || event.detail > 1)
          return;
        current.current = (current.current + 1) % shapes.length;
        setIndex(current.current);
        engine.current?.change(current.current);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          engine.current?.drag(event.key === 'ArrowRight' ? 0.4 : -0.4, 0);
        }
        if (event.key?.toLowerCase() === 's') engine.current?.scatter();
      }}
    >
      <canvas ref={canvas} width={900} height={900} className="block size-full object-contain" />
    </button>
  );
}
