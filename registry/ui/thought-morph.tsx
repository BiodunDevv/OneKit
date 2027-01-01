'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';

export type ThoughtMorphState = 'thinking' | 'searching' | 'reasoning' | 'planning' | 'writing';

export const thoughtMorphStates: { state: ThoughtMorphState; label: string }[] = [
  { state: 'thinking', label: 'Thinking' },
  { state: 'searching', label: 'Searching the web' },
  { state: 'reasoning', label: 'Reasoning' },
  { state: 'planning', label: 'Planning' },
  { state: 'writing', label: 'Writing' },
];

export type ThoughtMorphProps = {
  state?: ThoughtMorphState;

  size?: number | string;

  dots?: number;

  interactive?: boolean;
  className?: string;
};

type Vec3 = [number, number, number];
type Frame = {
  ctx: CanvasRenderingContext2D;
  time: number;
  delta: number;
  size: number;
  ink: string;
};

function rotate([x, y, z]: Vec3, ax: number, ay: number, az = 0): Vec3 {
  let cy = Math.cos(ax);
  let sy = Math.sin(ax);
  const y1 = y * cy - z * sy;
  const z1 = y * sy + z * cy;
  cy = Math.cos(ay);
  sy = Math.sin(ay);
  const x2 = x * cy + z1 * sy;
  const z2 = -x * sy + z1 * cy;
  cy = Math.cos(az);
  sy = Math.sin(az);
  return [x2 * cy - y1 * sy, x2 * sy + y1 * cy, z2];
}

function project([x, y, z]: Vec3, size: number, fov = 3.2) {
  const k = fov / (fov - z);
  const half = size / 2;
  return {
    x: half + x * k * half * 0.82,
    y: half - y * k * half * 0.82,
    depth: (z + 1) / 2,
    scale: k,
  };
}

function fibonacciSphere(count: number): Vec3[] {
  const points: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    points.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  return points;
}

function dot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  ink: string,
  alpha: number,
) {
  if (alpha <= 0.01 || radius <= 0) return;
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function useDotCanvas(draw: (frame: Frame) => void, redrawKey: string, reduce: boolean) {
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef(draw);
  const redraw = useRef<(key: string) => void>(() => {});
  useEffect(() => {
    live.current = draw;
  });
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let raf = 0;
    let last = 0;
    let time = reduce ? 1.4 : 0;
    let visible = false;
    let frames = 0;
    let ink: string | null = null;
    const read = () => getComputedStyle(canvas).getPropertyValue('--primary').trim();
    const frame = (now: number) => {
      const size = canvas.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const px = Math.max(1, Math.round(size * dpr));
      if (canvas.width !== px) canvas.width = canvas.height = px;
      const delta = last ? Math.min(Math.max(0, (now - last) / 1000), 0.1) : 0;
      last = now;
      if (!reduce) time += delta;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      if (++frames % 20 === 0) ink = null;
      ink ??= read();
      live.current({ ctx, time, delta, size, ink });
      raf = visible && !reduce && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const paint = () => {
      if (raf || !visible) return;
      last = 0;
      ink = null;
      frame(performance.now());
    };
    redraw.current = paint;
    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      paint();
    });
    seen.observe(canvas);
    const theme = new MutationObserver(paint);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-preset'],
    });
    document.addEventListener('visibilitychange', paint);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      theme.disconnect();
      document.removeEventListener('visibilitychange', paint);
      redraw.current = () => {};
    };
  }, [reduce]);
  useEffect(() => redraw.current(redrawKey), [redrawKey]);
  return ref;
}

type Shape = {
  spin: number;
  points: Vec3[];

  lit: (i: number, p: Vec3, t: number, local: number) => number;
};

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

const TYPE_TIME = 2.8;

const TYPE_HOLD = 1.4;

const MORPH_TIME = 1.4;

const SETTLED = 1e9;

function buildShapes(n: number): Record<ThoughtMorphState, Shape> {
  const RINGS = 7;
  const radar: Vec3[] = [];
  for (let i = 0; i < n; i++) {
    const ring = 1 + (i % RINGS);
    const r = (ring / RINGS) * 0.95;
    const a = (Math.floor(i / RINGS) / (n / RINGS)) * Math.PI * 2 + ring * 0.4;
    radar.push([Math.cos(a) * r, Math.sin(a) * r, 0]);
  }

  const helix: Vec3[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * 2 - 1;
    const a = t * Math.PI * 3.2;
    if (i % 6 === 0) {
      const k = hash(i) * 2 - 1;
      helix.push([Math.cos(a) * 0.42 * k, t * 0.95, Math.sin(a) * 0.42 * k]);
    } else {
      const strand = i % 2 ? Math.PI : 0;
      helix.push([Math.cos(a + strand) * 0.42, t * 0.95, Math.sin(a + strand) * 0.42]);
    }
  }

  const NODES = [-0.85, -0.42, 0, 0.42, 0.85];
  const routeY = (x: number) => Math.sin(x * 3.1) * 0.38;
  const path: Vec3[] = [];
  for (let i = 0; i < n; i++) {
    if (i % 4 === 0) {
      const node = NODES[(i / 4) % NODES.length] ?? 0;
      const a = hash(i) * Math.PI * 2;
      const r = 0.05 + hash(i + 9) * 0.07;
      path.push([node + Math.cos(a) * r, routeY(node) + Math.sin(a) * r, 0]);
    } else {
      const x = (hash(i) * 2 - 1) * 0.9;
      path.push([x, routeY(x) + (hash(i + 3) - 0.5) * 0.03, 0]);
    }
  }

  const COLS = Math.max(8, Math.round(Math.sqrt(n * 2.2)));
  const ROWS = Math.ceil(n / COLS);
  const page: Vec3[] = [];
  for (let i = 0; i < n; i++) {
    const c = i % COLS;
    const r = Math.floor(i / COLS);
    page.push([-0.9 + (c / (COLS - 1)) * 1.8, 0.6 - (r / Math.max(1, ROWS - 1)) * 1.2, 0]);
  }

  return {
    thinking: {
      spin: 1,
      points: fibonacciSphere(n),
      lit: (_, p, t) => Math.exp(-((p[1] - Math.sin(t * 1.4)) ** 2) * 7),
    },
    searching: {
      spin: 0,
      points: radar,
      lit: (_, p, t) => {
        const a = Math.atan2(p[1], p[0]);
        const sweep = (t * 2.2) % (Math.PI * 2);
        const d = (((sweep - a) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        return Math.exp(-d * 1.6);
      },
    },
    reasoning: {
      spin: 1.4,
      points: helix,
      lit: (_, p, t) => Math.exp(-((p[1] - Math.sin(t * 1.1) * 0.9) ** 2) * 10),
    },
    planning: {
      spin: 0,
      points: path,
      lit: (_, p, t) => Math.exp(-((p[0] - (((t * 0.6) % 2.4) - 1.2)) ** 2) * 14),
    },
    writing: {
      spin: 0,
      points: page,
      lit: (i, _, __, local) => {
        if (hash(i * 3) < 0.18) return -1;
        const cycle = TYPE_TIME + TYPE_HOLD;
        const caret =
          local >= SETTLED ? n : ((Math.max(0, local - MORPH_TIME * 0.5) % cycle) / TYPE_TIME) * n;
        if (i > caret) return -1;
        return caret - i < Math.max(4, n / 120) ? 1 : 0.38;
      },
    },
  };
}

export function ThoughtMorph({
  state = 'thinking',
  size = 320,
  dots = 760,
  interactive = true,
  className,
}: ThoughtMorphProps) {
  const reduce = useReducedMotion() ?? false;
  const shapes = useMemo(() => buildShapes(Math.max(40, Math.round(dots))), [dots]);
  const n = shapes.thinking.points.length;
  const st = useRef({
    from: state,
    to: state,
    since: 0,
    clock: 0,
    pointer: { x: -1e4, y: -1e4 },
    ox: new Float32Array(n),
    oy: new Float32Array(n),
  });

  useEffect(() => {
    const s = st.current;
    if (state === s.to) return;
    s.from = reduce ? state : s.to;
    s.to = state;
    s.since = s.clock;
  }, [state, reduce]);

  const ref = useDotCanvas(
    ({ ctx, time, delta, size: px, ink }) => {
      const s = st.current;
      s.clock = time;
      if (s.ox.length !== n) {
        s.ox = new Float32Array(n);
        s.oy = new Float32Array(n);
      }
      const A = shapes[s.from];
      const B = shapes[s.to];
      const local = reduce ? SETTLED : time - s.since;
      const raw = reduce ? 1 : clamp(local / MORPH_TIME);
      const sway = Math.sin(time * 0.5) * 0.28;
      const r = Math.max(0.6, px / 210) * Math.sqrt(760 / Math.max(160, n));
      const R = px * 0.16;
      const follow = Math.min(1, delta * 9);

      for (let i = 0; i < n; i++) {
        const e = ease(clamp((raw - hash(i) * 0.35) / 0.65));
        const pa = A.points[i] as Vec3;
        const pb = B.points[i] as Vec3;
        const arc = Math.sin(e * Math.PI);
        const swirl = arc * 0.35 * (hash(i + 5) - 0.5);
        const p: Vec3 = [
          pa[0] + (pb[0] - pa[0]) * e + swirl,
          pa[1] + (pb[1] - pa[1]) * e - swirl * 0.6,
          pa[2] + (pb[2] - pa[2]) * e + arc * (hash(i + 7) - 0.5) * 0.6,
        ];
        const yaw = time * 0.5 * (A.spin + (B.spin - A.spin) * e) + sway;
        const pr = project(rotate(p, 0.28, yaw), px);

        const dx = pr.x - s.pointer.x;
        const dy = pr.y - s.pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        const push = d < R ? (1 - d / R) ** 2 * px * 0.07 : 0;
        const ox = (s.ox[i] ?? 0) + ((dx / d) * push - (s.ox[i] ?? 0)) * follow;
        s.ox[i] = ox;
        const oy = (s.oy[i] ?? 0) + ((dy / d) * push - (s.oy[i] ?? 0)) * follow;
        s.oy[i] = oy;

        const la = A.lit(i, pa, time, SETTLED);
        const lb = B.lit(i, pb, time, local);
        const hidden = (la < 0 ? 1 - e : 0) + (lb < 0 ? e : 0);
        const lit = Math.max(0, la) * (1 - e) + Math.max(0, lb) * e;
        const alpha = (0.14 + pr.depth * 0.5) * (0.45 + lit * 1.3) * (1 - hidden * 0.92);
        dot(ctx, pr.x + ox, pr.y + oy, r * pr.scale * (0.7 + lit * 0.7), ink, alpha);
      }
    },
    state,
    reduce,
  );

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`AI agent, ${state}`}
      className={cn('block shrink-0', className)}
      style={{ width: size, height: typeof size === 'number' ? size : 'auto', aspectRatio: '1' }}
      onPointerMove={
        interactive
          ? (e) => {
              if (e.pointerType === 'touch') return;
              const box = e.currentTarget.getBoundingClientRect();
              st.current.pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
            }
          : undefined
      }
      onPointerLeave={interactive ? () => (st.current.pointer = { x: -1e4, y: -1e4 }) : undefined}
    />
  );
}
