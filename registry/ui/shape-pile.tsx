'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { token, watchTheme } from '@/registry/lib/theme-watch';
import { cn } from '@/registry/lib/utils';

export const shapePileMessages = { toss: 'Toss the shapes' };

const tones = [
  '--ember-via',
  '--primary',
  '--ember-from',
  '--ember-to',
  '--destructive',
  '--foreground',
];

type Body = {
  index: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  spin: number;
};

export interface ShapePileProps extends ComponentProps<'div'> {
  count?: number;
  labels?: Partial<typeof shapePileMessages>;
}

function place(index: number, width: number, height: number): Body {
  const r = Math.min(
    width / 8,
    Math.min(width, height) * (0.054 + 0.0135 * (1 + Math.sin(index * 17))),
  );
  return {
    index,
    r,
    x: r + (width - 2 * r) * ((0.29 + index * 0.618) % 1),
    y: r + (height - 2 * r) * (0.94 - ((index * 0.171) % 0.87)),
    vx: Math.sin(index * 43) * 49,
    vy: 0,
    angle: index * 0.6,
    spin: Math.sin(index * 3),
  };
}

function draw(context: CanvasRenderingContext2D, body: Body, fill: string, eye: string) {
  context.save();
  context.translate(body.x, body.y);
  context.rotate(body.angle);
  context.scale(body.r, body.r);
  context.fillStyle = fill;
  context.beginPath();
  const kind = body.index % 5;
  if (kind === 0) context.arc(0, 0, 1, 0, Math.PI * 2);
  else if (kind === 1) context.roundRect(-0.9, -0.9, 1.8, 1.8, 0.26);
  else if (kind === 2) {
    for (let n = 0; n < 6; n++) {
      const a = (n * Math.PI) / 3;
      const x = Math.cos(a) * 0.56;
      const y = Math.sin(a) * 0.56;
      context.moveTo(x + 0.5, y);
      context.arc(x, y, 0.5, 0, Math.PI * 2);
    }
  } else if (kind === 3) {
    context.moveTo(-1, 0.52);
    context.quadraticCurveTo(-1, 0.87, -0.57, 0.87);
    context.lineTo(0.57, 0.87);
    context.quadraticCurveTo(1.13, 0.87, 0.94, 0.37);
    context.lineTo(0.29, -0.88);
    context.quadraticCurveTo(0, -1.28, -0.29, -0.88);
    context.closePath();
  } else context.roundRect(-1, -0.77, 2, 1.54, 0.76);
  context.fill();
  context.fillStyle = eye;
  context.beginPath();
  context.roundRect(-0.32, -0.29, 0.2, 0.53, 0.1);
  context.roundRect(0.12, -0.29, 0.2, 0.53, 0.1);
  context.fill();
  context.restore();
}

function mount(canvas: HTMLCanvasElement, still: boolean) {
  const context = canvas.getContext('2d');
  if (!context) return;
  let width = 1;
  let height = 1;
  let last = 0;
  let frame = 0;
  let visible = false;
  let quiet = 0;
  let total = 27;
  let held: Body | undefined;
  let bodies: Body[] = [];
  let fills: string[] = [];
  let eye = '';
  const cursor = { x: -1000, y: -1000 };

  const colours = () => {
    fills = tones.map((name) => token(canvas, name));
    eye = token(canvas, '--card');
  };

  const step = (dt: number) => {
    for (const body of bodies) {
      if (body === held) continue;
      body.vy += 1250 * dt;
      const dx = body.x - cursor.x;
      const dy = body.y - cursor.y;
      const d = Math.hypot(dx, dy);
      if (!held && d < body.r * 2.6) {
        const force = ((2.6 * body.r - d) * dt * 34) / (1 + d);
        body.vx += dx * force;
        body.vy += dy * force;
      }
      body.x += body.vx * dt;
      body.y += body.vy * dt;
      body.angle += body.spin * dt;
      body.spin *= 0.994;
    }
    for (let pass = 0; pass < 5; pass++) {
      bodies.forEach((body, i) => {
        for (let j = i + 1; j < bodies.length; j++) {
          const other = bodies[j] as Body;
          const x = other.x - body.x;
          const y = other.y - body.y;
          const reach = other.r + body.r;
          if (x * x + y * y >= reach * reach) continue;
          const d = Math.hypot(x, y) || 1;
          const nx = x / d;
          const ny = y / d;
          const overlap = reach - d;
          const push = Math.min(0, (other.vx - body.vx) * nx + (other.vy - body.vy) * ny) * 0.66;
          if (body !== held) {
            body.x -= nx * overlap * 0.5;
            body.y -= ny * overlap * 0.5;
            body.vx += nx * push;
            body.vy += ny * push;
            body.spin += ny * push * 0.001;
          }
          if (other !== held) {
            other.x += nx * overlap * 0.5;
            other.y += ny * overlap * 0.5;
            other.vx -= nx * push;
            other.vy -= ny * push;
            other.spin -= ny * push * 0.001;
          }
        }
        if (body.x < body.r || body.x > width - body.r) {
          body.x = Math.max(body.r, Math.min(width - body.r, body.x));
          body.vx *= -0.55;
        }
        if (body.y > height - body.r) {
          body.y = height - body.r;
          body.vy = -Math.abs(body.vy) * 0.34;
          body.vx *= 0.93;
          body.spin *= 0.91;
        }
        if (body.y < body.r) {
          body.y = body.r;
          body.vy = Math.abs(body.vy) * 0.5;
        }
      });
    }
  };

  const paint = () => {
    context.clearRect(0, 0, width, height);
    for (const body of bodies) draw(context, body, fills[body.index % fills.length] ?? eye, eye);
  };

  const tick = (now: number) => {
    frame = 0;
    if (!visible || still) return;
    const dt = Math.max(0, Math.min(0.032, (now - last) / 1000));
    last = now;
    step(dt / 2);
    step(dt / 2);
    paint();
    const fastest = bodies.reduce((most, b) => Math.max(most, Math.abs(b.vx), Math.abs(b.vy)), 0);
    quiet = fastest < 14 && !held ? quiet + dt : 0;
    if (quiet < 1) frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    quiet = 0;
    if (frame || still || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const settle = () => {
    for (let i = 0; i < 160; i++) step(1 / 90);
  };

  const fill = () => {
    bodies = Array.from({ length: total }, (_, i) => place(i, width, height));
    settle();
    paint();
    wake();
  };

  const resize = new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    colours();
    fill();
  });
  const view = new IntersectionObserver((entries) => {
    visible = Boolean(entries.at(-1)?.isIntersecting);
    wake();
  });
  const unwatch = watchTheme(canvas, () => {
    colours();
    paint();
  });
  const point = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    cursor.x = event.clientX - box.left;
    cursor.y = event.clientY - box.top;
  };
  const grab = (event: PointerEvent) => {
    if (!event.isPrimary || still) return;
    point(event);
    held = bodies.find((b) => Math.hypot(b.x - cursor.x, b.y - cursor.y) < b.r * 1.25);
    if (held) canvas.setPointerCapture(event.pointerId);
    wake();
  };
  const move = (event: PointerEvent) => {
    if (still || (!held && event.pointerType !== 'mouse')) return;
    point(event);
    if (held) {
      held.vx = Math.max(-800, Math.min(800, (cursor.x - held.x) * 20));
      held.vy = Math.max(-800, Math.min(800, (cursor.y - held.y) * 20));
      held.x = cursor.x;
      held.y = cursor.y;
    }
    wake();
  };
  const release = () => {
    held = undefined;
    cursor.x = -1000;
    cursor.y = -1000;
  };
  canvas.addEventListener('pointerdown', grab);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', release);
  canvas.addEventListener('pointerleave', release);
  resize.observe(canvas);
  view.observe(canvas);

  return {
    count(next: number) {
      total = Math.min(50, Math.max(0, Math.floor(next)));
      if (width > 1) fill();
    },
    toss() {
      for (const body of bodies) {
        body.vx = 240 * Math.cos(body.index * 3.1);
        body.vy = -Math.sqrt(1500 * height) * (0.8 + 0.2 * Math.cos(body.index));
        body.spin = 7 * Math.sin(body.index * 15);
      }
      if (still) {
        settle();
        paint();
      } else wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      unwatch();
      canvas.removeEventListener('pointerdown', grab);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', release);
      canvas.removeEventListener('pointerleave', release);
    },
  };
}

export function ShapePile({ count = 27, labels, className, children, ...props }: ShapePileProps) {
  const t = useMessages('shapePile', shapePileMessages, labels);
  const still = Boolean(useReducedMotion());
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pile, setPile] = useState<ReturnType<typeof mount>>();

  useEffect(() => {
    if (!canvas.current) return;
    const made = mount(canvas.current, still);
    setPile(made);
    return () => made?.stop();
  }, [still]);

  useEffect(() => pile?.count(count), [pile, count]);

  return (
    <div
      {...props}
      data-slot="shape-pile"
      className={cn(
        'relative isolate h-80 w-full overflow-hidden rounded-2xl border bg-card',
        className,
      )}
    >
      <canvas ref={canvas} className="absolute inset-0 -z-10 size-full touch-none" />
      {children}
      <button
        type="button"
        onClick={() => pile?.toss()}
        className="absolute top-3 right-3 h-10 rounded-full border bg-card px-4 text-card-foreground text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t('toss')}
      </button>
    </div>
  );
}
