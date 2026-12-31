'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Point = { x: number; y: number };

const SEGMENTS = 260;
const HALF_WIDTH = 14;
const folds = ['--ember-to', '--ember-from', '--primary'];

/** A ribbon that waves and turns over, in the theme's colours. */
export function TwistingRibbon({
  className,
  children,
  twists = 6,
  speed = 1,
}: {
  className?: string;
  children?: React.ReactNode;
  /** How many times it turns over along its length. */
  twists?: number;
  speed?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let time = 0;
    let frame = 0;
    let seen = true;
    let face = '';
    let fold: string[] = [];

    const paint = () => {
      const style = getComputedStyle(element);
      face = style.getPropertyValue('--ember-via');
      fold = folds.map((name) => style.getPropertyValue(name));
    };

    const quad = (a: Point, b: Point, c: Point, d: Point) => {
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.lineTo(c.x, c.y);
      context.lineTo(d.x, d.y);
      context.closePath();
      context.fill();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const tall = Math.min(1, height / 420);
      const spine = Array.from({ length: SEGMENTS + 1 }, (_, index) => {
        const along = index / SEGMENTS;
        return {
          x: along * width * 1.4 - width * 0.2,
          y:
            height / 2 +
            Math.sin(along * Math.PI * 3.5 + time * 0.7) * 110 * tall +
            Math.sin(along * Math.PI * 7 + time * 1.1) * 30 * tall,
        };
      });
      const turns = spine.map((_, index) =>
        Math.cos((index / SEGMENTS) * Math.PI * twists + time * 0.5),
      );
      const top: Point[] = [];
      const bottom: Point[] = [];
      spine.forEach((point, index) => {
        const before = spine[Math.max(0, index - 1)] ?? point;
        const after = spine[Math.min(SEGMENTS, index + 1)] ?? point;
        const length = Math.hypot(after.x - before.x, after.y - before.y) || 1;
        const reach = HALF_WIDTH * (turns[index] ?? 0);
        const x = (-(after.y - before.y) / length) * reach;
        const y = ((after.x - before.x) / length) * reach;
        top.push({ x: point.x + x, y: point.y + y });
        bottom.push({ x: point.x - x, y: point.y - y });
      });

      for (let index = 0; index < SEGMENTS; index++) {
        const [a, b, c, d] = [top[index], top[index + 1], bottom[index + 1], bottom[index]];
        if (!a || !b || !c || !d) continue;
        const along = index / SEGMENTS;
        context.globalAlpha = 1;
        context.fillStyle = fold[Math.floor((along * 6 + time * 0.3) % fold.length)] ?? face;
        quad(a, b, c, d);
        // The flat side shows its own colour, fading as it turns edge on.
        context.globalAlpha = Math.abs(turns[index] ?? 0) ** 1.2;
        context.fillStyle = face;
        quad(a, b, c, d);
      }
      context.globalAlpha = 1;
    };

    const size = () => {
      const scale = window.devicePixelRatio || 1;
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = width * scale;
      element.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    };

    let before = 0;
    const tick = (now: number) => {
      time += (before ? Math.min(0.05, (now - before) / 1000) : 1 / 60) * 1.08 * speed;
      before = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const run = () => {
      cancelAnimationFrame(frame);
      before = 0;
      if (seen && !still) frame = requestAnimationFrame(tick);
    };

    paint();
    const resized = new ResizeObserver(size);
    resized.observe(element);
    const shown = new IntersectionObserver(([entry]) => {
      seen = Boolean(entry?.isIntersecting);
      run();
    });
    shown.observe(element);
    const themed = new MutationObserver(() => {
      paint();
      draw();
    });
    themed.observe(document.documentElement, {
      attributeFilter: ['class', 'data-preset', 'data-surface'],
    });

    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      shown.disconnect();
      themed.disconnect();
    };
  }, [twists, speed]);

  return (
    <div className={cn('relative size-full overflow-hidden bg-background', className)}>
      <div aria-hidden="true" className="absolute inset-0">
        <canvas ref={canvas} className="size-full" />
      </div>
      {children ? <div className="relative size-full">{children}</div> : null}
    </div>
  );
}
