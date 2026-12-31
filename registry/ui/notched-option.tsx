'use client';

import { Check } from 'lucide-react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { cn } from '@/registry/lib/utils';

export interface NotchedOptionProps extends Omit<ComponentProps<'input'>, 'type' | 'children'> {
  label: string;
  description: string;
  price?: string;
}

type Point = readonly [number, number];
type Curve = readonly [Point, Point, Point];

const radius = 21;
const corner = radius * Math.SQRT2;
const center = corner + 2;
const polar = (x: number, y: number, r: number, a: number): Point => [
  x + r * Math.cos(a),
  y + r * Math.sin(a),
];

function arc(cx: number, cy: number, r: number, from: number, to: number): Curve {
  const reach = (4 / 3) * Math.tan((to - from) / 4) * r;
  const start = polar(cx, cy, r, from);
  const end = polar(cx, cy, r, to);
  return [
    [start[0] - Math.sin(from) * reach, start[1] + Math.cos(from) * reach],
    [end[0] + Math.sin(to) * reach, end[1] - Math.cos(to) * reach],
    end,
  ];
}

const plain = Array.from({ length: 4 }, (_, i) =>
  arc(20, 20, 18, Math.PI + (i * Math.PI) / 8, Math.PI + ((i + 1) * Math.PI) / 8),
);
const enter = polar(center, center, radius, Math.PI * 0.75);
const exit = polar(center, center, radius, -Math.PI * 0.25);
const notched: Curve[] = [
  [[2, 52], [enter[0] - 9, enter[1] - 9], enter],
  arc(center, center, radius, Math.PI * 0.75, Math.PI * 0.25),
  arc(center, center, radius, Math.PI * 0.25, -Math.PI * 0.25),
  [
    [exit[0] - 9, exit[1] - 9],
    [52, 2],
    [64, 2],
  ],
];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function outline(width: number, height: number, t: number) {
  const w = width - 2;
  const h = height - 2;
  let path = `M2 ${mix(20, 64, t)}`;
  notched.forEach((segment, i) => {
    path += ` C${segment
      .map(([x, y], j) => {
        const [a, b] = plain[i]?.[j] ?? [x, y];
        return `${mix(a, x, t)} ${mix(b, y, t)}`;
      })
      .join(' ')}`;
  });
  return `${path} H${w - 16} Q${w} 2 ${w} 18 V${h - 16} Q${w} ${h} ${w - 16} ${h} H18 Q2 ${h} 2 ${h - 16} Z`;
}

export function NotchedOption({
  label,
  description,
  price,
  className,
  checked,
  defaultChecked = false,
  onChange,
  ...props
}: NotchedOptionProps) {
  const [own, setOwn] = useState(defaultChecked);
  const active = checked ?? own;
  const still = Boolean(useReducedMotion());
  const box = useRef<HTMLLabelElement>(null);
  const [size, setSize] = useState({ width: 330, height: 128 });
  const shape = useMotionValue(active ? 1 : 0);
  const path = useTransform(shape, (t) =>
    outline(size.width, size.height, Math.max(0, Math.min(1, t))),
  );

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setSize({ width: element.clientWidth, height: element.clientHeight });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (still) {
      shape.set(active ? 1 : 0);
      return;
    }
    const run = animate(shape, active ? 1 : 0, {
      type: 'spring',
      stiffness: 285,
      damping: 23,
      mass: 0.72,
    });
    return () => run.stop();
  }, [active, still, shape]);

  return (
    <label
      ref={box}
      data-slot="notched-option"
      className={cn(
        'relative block min-h-32 w-full max-w-sm cursor-pointer px-6 pt-17 pb-5 text-foreground has-disabled:cursor-not-allowed has-disabled:opacity-50',
        className,
      )}
    >
      <input
        {...props}
        type="checkbox"
        checked={active}
        className="peer sr-only"
        onChange={(event) => {
          setOwn(event.currentTarget.checked);
          onChange?.(event);
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full text-input peer-focus-visible:text-ring peer-focus-visible:[&>path]:stroke-[4px] peer-aria-invalid:text-destructive"
      >
        <motion.path d={path} fill="var(--card)" stroke="currentColor" strokeWidth="2" />
        <motion.path
          d={path}
          fill="var(--primary)"
          fillOpacity="0.08"
          stroke="var(--primary)"
          strokeWidth="2"
          initial={false}
          animate={{ opacity: active ? 1 : 0 }}
        />
      </svg>
      <span
        aria-hidden="true"
        className={cn(
          'absolute grid size-8 place-items-center rounded-full border border-input bg-card transition-[scale,background-color] duration-200 motion-reduce:transition-none',
          active ? 'border-primary bg-primary text-primary-foreground' : 'scale-90',
        )}
        style={{ left: center - 16, top: center - 16 }}
      >
        <Check className={cn('size-4', active ? 'opacity-100' : 'opacity-0')} strokeWidth={2.6} />
      </span>
      {price ? (
        <span className="absolute top-6 right-6 font-semibold text-sm tabular-nums">{price}</span>
      ) : null}
      <span className="relative block font-semibold text-sm">{label}</span>
      <span className="relative mt-1 block text-muted-foreground text-sm">{description}</span>
    </label>
  );
}
