'use client';

import { AnimatePresence, animate, motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const glyphs = {
  home: 'M3 18V10.5339C3 9.57062 3.46259 8.66591 4.24353 8.1019L10.2435 3.76856C11.2921 3.01128 12.7079 3.01128 13.7565 3.76856L19.7565 8.1019C20.5374 8.66591 21 9.57062 21 10.5339V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18Z',
  blog: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
  marker:
    'M12 21C12 21 9.39536 18.8605 7.3637 16C6.06474 14.1711 5 12.0475 5 10C5 6.134 8.134 3 12 3C15.866 3 19 6.134 19 10C19 12.0475 17.9353 14.1711 16.6363 16C14.6046 18.8605 12 21 12 21Z',
  email:
    'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
  linkedin:
    'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  github:
    'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
};
const thin = [
  'M12.6387 3.53796L15.1949 7.69178C15.7004 8.51322 15.7802 9.5276 15.4092 10.4179L11.3846 20.0769C11.2016 20.516 11.5243 21 12 21V21C12.4757 21 12.7984 20.516 12.6154 20.0769L8.5908 10.4179C8.21983 9.5276 8.29956 8.51322 8.80506 7.69178L11.3613 3.53796C11.6541 3.06206 12.3459 3.06206 12.6387 3.53796Z',
  'M12.1483 3.46366L12.8548 8.05624C12.9493 8.67024 12.8508 9.29842 12.573 9.85405L8.08541 18.8292C7.58673 19.8265 8.31198 21 9.42705 21H14.5729C15.688 21 16.4133 19.8265 15.9146 18.8292L11.427 9.85405C11.1492 9.29842 11.0507 8.67024 11.1452 8.05624L11.8517 3.46366C11.8778 3.29407 12.1222 3.29407 12.1483 3.46366Z',
] as const;
const drop = [
  'M12 21C12 21 15.3954 18.8605 13.3637 16C12.0647 14.1711 9.51275 11.9823 9 10C8 6.134 10.134 3 12 3C13.866 3 16 6.134 15 10C14.4873 11.9823 11.9353 14.1711 10.6363 16C8.60464 18.8605 12 21 12 21Z',
  'M12 21C12 21 14.0216 19.0215 14.3637 16C14.6026 13.8898 13.5128 11.9823 13 10C12 6.134 13.134 3 12 3C10.866 3 12 6.134 11 10C10.4873 11.9823 9.39736 13.8898 9.6363 16C9.97843 19.0215 12 21 12 21Z',
] as const;

export type DockGlyph = keyof typeof glyphs;

export interface GlassDockItem {
  title: string;
  icon: DockGlyph | Exclude<ReactNode, string>;
  href?: string;
  onClick?: () => void;
}

export interface GlassDockProps extends Omit<ComponentProps<'nav'>, 'children'> {
  items: readonly GlassDockItem[];
}

type Point = readonly [number, number];
type Ring = Point[];

const POINTS = 56;
const shapes = new Map<string, Ring[]>();

function even(line: Ring): Ring {
  const far = [0];
  line.forEach(([x, y], at) => {
    const [px, py] = line[at - 1] ?? [x, y];
    if (at) far.push((far[at - 1] ?? 0) + Math.hypot(x - px, y - py));
  });
  const total = far.at(-1) ?? 0;
  let at = 1;
  return Array.from({ length: POINTS }, (_, point) => {
    const goal = (point / POINTS) * total;
    while (at < line.length - 1 && (far[at] ?? 0) < goal) at += 1;
    const [ax, ay] = line[at - 1] ?? [12, 12];
    const [bx, by] = line[at] ?? [ax, ay];
    const from = far[at - 1] ?? 0;
    const part = (goal - from) / ((far[at] ?? 0) - from || 1);
    return [ax + (bx - ax) * part, ay + (by - ay) * part] as const;
  });
}

function trace(d: string): Ring[] {
  const known = shapes.get(d);
  if (known) return known;
  const lines: Ring[] = [];
  let line: Ring = [];
  let x = 0;
  let y = 0;
  let start: Point = [0, 0];
  let bend: Point | null = null;
  for (const [, code = '', words = ''] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const key = code.toUpperCase();
    const near = code !== key;
    const all = (words.match(/-?(?:\d+\.\d+|\.\d+|\d+)/g) ?? []).map(Number);
    const size = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4 }[key] ?? 0;
    if (key === 'Z') {
      line.push(start);
      [x, y] = start;
      bend = null;
    }
    for (let at = 0; size && at + size <= all.length; at += size) {
      const n = all.slice(at, at + size);
      const by = near ? [x, y] : [0, 0];
      const pair = (from: number): Point => [
        (n[from] ?? 0) + (by[0] ?? 0),
        (n[from + 1] ?? 0) + (by[1] ?? 0),
      ];
      if (key === 'C' || key === 'S') {
        const one: Point =
          key === 'C' ? pair(0) : bend ? [2 * x - bend[0], 2 * y - bend[1]] : [x, y];
        const two = pair(size - 4);
        const end = pair(size - 2);
        for (let step = 1; step <= 10; step += 1) {
          const t = step / 10;
          const u = 1 - t;
          const mix = (i: 0 | 1, from: number) =>
            u ** 3 * from + 3 * u * u * t * one[i] + 3 * u * t * t * two[i] + t ** 3 * end[i];
          line.push([mix(0, x), mix(1, y)]);
        }
        bend = two;
        [x, y] = end;
        continue;
      }
      bend = null;
      if (key === 'H') x = (n[0] ?? 0) + (by[0] ?? 0);
      else if (key === 'V') y = (n[0] ?? 0) + (by[1] ?? 0);
      else [x, y] = pair(0);
      if (key === 'M' && !at) {
        line = [];
        lines.push(line);
        start = [x, y];
      }
      line.push([x, y]);
    }
  }
  const rings = lines.filter((one) => one.length > 2).map(even);
  shapes.set(d, rings);
  return rings;
}

function lineUp(ring: Ring, onto: Ring): Ring {
  let best = ring;
  let least = Number.POSITIVE_INFINITY;
  for (const way of [ring, [...ring].reverse()]) {
    for (let turn = 0; turn < POINTS; turn += 2) {
      const turned = [...way.slice(turn), ...way.slice(0, turn)];
      let gap = 0;
      for (let at = 0; at < POINTS; at += 4) {
        const a = turned[at];
        const b = onto[at];
        if (a && b) gap += (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
      }
      if (gap < least) {
        least = gap;
        best = turned;
      }
    }
  }
  return best;
}

const blend = (from: Ring[], to: Ring[], by: number) =>
  from
    .map((ring, at) => {
      const points = ring.map(([x, y], point) => {
        const [tx, ty] = to[at]?.[point] ?? [x, y];
        return `${(x + (tx - x) * by).toFixed(2)} ${(y + (ty - y) * by).toFixed(2)}`;
      });
      return `M${points.join('L')}Z`;
    })
    .join('');

const spring = (t: number) =>
  t >= 1 ? 1 : 2 ** (-10 * t) * Math.sin(((t - 0.225) * Math.PI * 2) / 0.9) + 1;

function morph(path: SVGPathElement, glyph: DockGlyph) {
  const full = glyphs[glyph];
  const rest = trace(full);
  const [first, second] = (glyph === 'home' ? thin : drop).map((d) => trace(d)[0] ?? []);
  const centre: Ring = Array.from({ length: POINTS }, () => [12, 12] as const);
  const wide = rest.map((ring, at) => (at ? centre : lineUp(first ?? centre, ring)));
  const slim = rest.map((ring, at) => (at ? centre : lineUp(second ?? centre, ring)));
  const run = animate(0, 0.95, {
    duration: 0.95,
    ease: 'linear',
    onUpdate: (time) => {
      if (time < 0.1) return;
      const d =
        time < 0.2
          ? blend(rest, wide, (time - 0.1) * 10)
          : time < 0.25
            ? blend(wide, slim, (time - 0.2) * 20)
            : blend(slim, rest, spring((time - 0.25) / 0.7));
      path.setAttribute('d', d);
    },
    onComplete: () => path.setAttribute('d', full),
  });
  return () => {
    run.stop();
    path.setAttribute('d', full);
  };
}

function Glyph({ name, active }: { name: DockGlyph; active: boolean }) {
  const path = useRef<SVGPathElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    if (active && !still && path.current) return morph(path.current, name);
  }, [active, name, still]);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        ref={path}
        d={glyphs[name]}
        {...(name === 'github' ? { fill: 'currentColor', stroke: 'none' } : {})}
      />
    </svg>
  );
}

export function GlassDock({ items, className, ...props }: GlassDockProps) {
  const [active, setActive] = useState<number | null>(null);
  const [way, setWay] = useState(1);
  const [middle, setMiddle] = useState(0);
  const still = useReducedMotion();
  const shown = active === null ? undefined : items[active];

  const point = (at: number, cell: HTMLElement) => {
    if (active !== null && at !== active) setWay(at > active ? 1 : -1);
    setMiddle(cell.offsetLeft + cell.offsetWidth / 2);
    setActive(at);
  };

  return (
    <nav
      aria-label="Dock"
      data-slot="glass-dock"
      onPointerLeave={() => setActive(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
      data-part="panel"
      className={cn(
        'relative w-max max-w-full rounded-2xl border border-foreground/15 bg-background/80 px-2 py-4 shadow-2xl backdrop-blur-xl sm:px-6',
        className,
      )}
      {...props}
    >
      <AnimatePresence>
        {shown ? (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92, y: 12, x: middle }}
            animate={{ opacity: 1, scale: 1, y: -60, x: middle }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={still ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 18 }}
            className="pointer-events-none absolute top-0 left-0 z-30 w-0"
          >
            <div
              data-part="action"
              className="flex w-max min-w-[100px] -translate-x-1/2 items-center justify-center overflow-hidden rounded-lg border border-background/25 bg-foreground px-5 py-2 text-background shadow-md"
            >
              <span className="relative flex h-4 items-center">
                <AnimatePresence mode="popLayout" custom={way} initial={false}>
                  <motion.span
                    key={shown.title}
                    custom={way}
                    variants={{
                      from: (side: number) => ({ x: side * 35, opacity: 0, filter: 'blur(6px)' }),
                      on: { x: 0, opacity: 1, filter: 'blur(0px)' },
                      to: (side: number) => ({ x: side * -35, opacity: 0, filter: 'blur(6px)' }),
                    }}
                    initial="from"
                    animate="on"
                    exit="to"
                    transition={{ duration: still ? 0 : 0.3, ease: 'easeOut' }}
                    className="whitespace-nowrap font-medium text-[13px] tracking-wide"
                  >
                    {shown.title}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <ul className="flex items-center justify-center sm:gap-4">
        {items.map((item, at) => {
          const on = at === active;
          const inside = (
            <motion.span
              className="grid size-full place-items-center"
              animate={still ? {} : { scale: on ? 1.1 : 1, y: on ? -3 : 0 }}
              whileTap={still ? undefined : { scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              {typeof item.icon === 'string' ? (
                <Glyph name={item.icon as DockGlyph} active={on} />
              ) : (
                item.icon
              )}
            </motion.span>
          );
          const look = cn(
            'block size-9 rounded-lg outline-none transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-ring sm:size-10 [&_svg]:size-[22px]',
            on ? 'text-foreground' : 'text-muted-foreground',
          );
          return (
            <li
              key={item.title}
              onPointerEnter={(event) => point(at, event.currentTarget)}
              onFocus={(event) => point(at, event.currentTarget)}
            >
              {item.href ? (
                <a href={item.href} aria-label={item.title} onClick={item.onClick} className={look}>
                  {inside}
                </a>
              ) : (
                <button
                  type="button"
                  aria-label={item.title}
                  onClick={item.onClick}
                  className={look}
                >
                  {inside}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
