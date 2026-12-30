'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export const orbStates = [
  'idle',
  'working',
  'reasoning',
  'searching',
  'waiting',
  'retrying',
  'compacting',
  'listening',
] as const;

export type OrbState = (typeof orbStates)[number];

export interface ThinkingOrbProps {
  /** What the assistant is doing. */
  state?: OrbState;
  /** Width and height in pixels. */
  size?: number;
  speed?: number;
  /** Name for screen readers. Uses the state when left out. */
  label?: string;
  className?: string;
}

const COUNT = 140;

const points = Array.from({ length: COUNT }, (_, index) => {
  const y = 1 - (2 * (index + 0.5)) / COUNT;
  const ring = Math.sqrt(1 - y * y);
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring, index };
});

type Dot = { x: number; y: number; z: number; glow: number };

function pose(state: OrbState, point: (typeof points)[number], time: number): Dot {
  const { x, y, z, index } = point;
  let spin = time * 0.6;
  let scale = 1;
  let glow = 1;
  let lift = 0;

  if (state === 'idle') scale = 1 + Math.sin(time * 1.4) * 0.05;
  if (state === 'working') spin = time * 2.2;
  if (state === 'reasoning') scale = 1 + Math.sin(time * 3 + y * 5) * 0.16;
  if (state === 'searching') {
    const beam = Math.sin(time * 2);
    glow = Math.max(0.18, 1 - Math.abs(y - beam) * 2.4);
  }
  if (state === 'waiting') glow = 0.25 + 0.75 * Math.max(0, Math.sin(time * 2.4 - index * 0.045));
  if (state === 'retrying') spin = Math.sin(time * 2.6) * 2.4;
  if (state === 'compacting') {
    const squeeze = 0.5 + 0.5 * Math.sin(time * 2.6);
    lift = squeeze;
    scale = 1 - squeeze * 0.12;
  }
  if (state === 'listening')
    scale = 1 + Math.abs(Math.sin(time * 6 + index * 1.7)) * 0.2 * (1 - Math.abs(y));

  const turnedX = x * Math.cos(spin) - z * Math.sin(spin);
  const turnedZ = x * Math.sin(spin) + z * Math.cos(spin);
  return { x: turnedX * scale, y: y * scale * (1 - lift * 0.65), z: turnedZ, glow };
}

export function ThinkingOrb({
  state = 'idle',
  size = 64,
  speed = 1,
  label,
  className,
}: ThinkingOrbProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    element.width = size * ratio;
    element.height = size * ratio;
    context.scale(ratio, ratio);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;

    const draw = (now: number) => {
      const time = still.matches ? 0.8 : (now / 1000) * speed;
      context.clearRect(0, 0, size, size);
      context.fillStyle = getComputedStyle(element).color;
      const radius = size * 0.38;
      const dot = Math.max(0.55, size / 90);
      for (const point of points) {
        const { x, y, z, glow } = pose(state, point, time);
        const depth = (z + 1.4) / 2.4;
        context.globalAlpha = Math.min(1, depth * glow);
        context.beginPath();
        context.arc(size / 2 + x * radius, size / 2 + y * radius, dot * depth, 0, Math.PI * 2);
        context.fill();
      }
      frame = visible && !still.matches ? requestAnimationFrame(draw) : 0;
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    });
    watch.observe(element);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [state, size, speed]);

  return (
    <span
      role="img"
      aria-label={label ?? state}
      className={cn('inline-flex text-foreground', className)}
    >
      <canvas ref={canvas} style={{ width: size, height: size }} />
    </span>
  );
}
