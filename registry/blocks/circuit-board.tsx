'use client';

import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

export interface CircuitPart {
  id: string;
  name: string;
  text?: string;
  icon?: ReactNode;
  href?: string;
  tone?: string;
}

export interface CircuitBoardProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  parts: CircuitPart[];
  chip?: ReactNode;
  seconds?: number;
}

const tones = ['var(--info)', 'var(--ember-via)', 'var(--success)', 'var(--warning)'];
const useFirstEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Trace = { id: string; d: string; end: { x: number; y: number } };
type Box = { x: number; y: number; w: number; h: number };
type Plan = { w: number; h: number; traces: Trace[]; spare: Trace[] };

function run(points: [number, number][], cut = 10) {
  let d = `M${points[0]?.join(' ')}`;
  for (let at = 1; at < points.length; at += 1) {
    const [x = 0, y = 0] = points[at] ?? [];
    const [bx = 0, by = 0] = points[at - 1] ?? [];
    const next = points[at + 1];
    if (!next) {
      d += `L${x} ${y}`;
      break;
    }
    const before = Math.hypot(x - bx, y - by);
    const after = Math.hypot(next[0] - x, next[1] - y);
    const size = Math.min(cut, before / 2, after / 2);
    if (!before || !after) continue;
    d += `L${x - ((x - bx) / before) * size} ${y - ((y - by) / before) * size}`;
    d += `L${x + ((next[0] - x) / after) * size} ${y + ((next[1] - y) / after) * size}`;
  }
  return d;
}

function plan(chip: Box, parts: { id: string; box: Box }[], w: number, h: number): Plan {
  const middle = chip.x + chip.w / 2;
  const low = chip.y + chip.h;
  const stacked = parts.length > 1 && Math.abs((parts[0]?.box.x ?? 0) - (parts[1]?.box.x ?? 0)) < 4;
  const count = parts.length;
  const pin = (index: number) => middle + (index - (count - 1) / 2) * Math.min(16, chip.w / count);
  const traces = parts.map(({ id, box }, index) => {
    const start = pin(index);
    if (stacked) {
      const lane = 7 + index * 5;
      const y = box.y + box.h / 2;
      const turn = low + 12 + (count - index) * 5;
      return {
        id,
        d: run([
          [start, low],
          [start, turn],
          [lane, turn],
          [lane, y],
          [box.x, y],
        ]),
        end: { x: box.x, y },
      };
    }
    const x = box.x + box.w / 2;
    const gap = box.y - low;
    const rank = Math.abs(index - (count - 1) / 2) / Math.max(1, (count - 1) / 2);
    const turn = low + gap * (0.72 - rank * 0.42);
    return {
      id,
      d: run([
        [start, low],
        [start, turn],
        [x, turn],
        [x, box.y],
      ]),
      end: { x, y: box.y },
    };
  });
  const spare: Trace[] = [];
  if (!stacked) {
    for (const side of [-1, 1]) {
      [0, 1, 2].forEach((lane) => {
        const from = side < 0 ? chip.x : chip.x + chip.w;
        const y = chip.y + (chip.h * (lane + 1)) / 4;
        const reach = Math.min(90 + lane * 52, side < 0 ? from - 12 : w - from - 12);
        if (reach < 30) return;
        const x = from + side * reach;
        const end = Math.max(8, y + (lane - 1.4) * 22);
        spare.push({
          id: `${side}${lane}`,
          d: run([
            [from, y],
            [x, y],
            [x, end],
          ]),
          end: { x, y: end },
        });
      });
    }
  }
  return { w, h, traces, spare };
}

export function CircuitBoard({
  parts,
  chip = 'OneKit',
  seconds = 2.6,
  className,
  ...props
}: CircuitBoardProps) {
  const root = useRef<HTMLDivElement>(null);
  const [board, setBoard] = useState<Plan | null>(null);
  const [lit, setLit] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const still = useReducedMotion();
  const names = parts.map((part) => part.id).join();

  // biome-ignore lint/correctness/useExhaustiveDependencies: New parts need new traces.
  useFirstEffect(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => {
      const box = (item: HTMLElement): Box => {
        let x = 0;
        let y = 0;
        for (
          let at: HTMLElement | null = item;
          at && at !== element;
          at = at.offsetParent as HTMLElement
        ) {
          x += at.offsetLeft;
          y += at.offsetTop;
        }
        return { x, y, w: item.offsetWidth, h: item.offsetHeight };
      };
      const middle = element.querySelector<HTMLElement>('[data-chip]');
      if (!middle || !element.offsetWidth) return;
      const found = [...element.querySelectorAll<HTMLElement>('[data-circuit]')].map((item) => ({
        id: item.dataset.circuit ?? '',
        box: box(item),
      }));
      setBoard(plan(box(middle), found, element.offsetWidth, element.offsetHeight));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const sized = new ResizeObserver(measure);
    sized.observe(element);
    const shown = new IntersectionObserver((entries) =>
      setSeen(Boolean(entries.at(-1)?.isIntersecting)),
    );
    shown.observe(element);
    return () => {
      sized.disconnect();
      shown.disconnect();
    };
  }, [names]);

  const toneOf = (index: number) => parts[index]?.tone ?? tones[index % tones.length];

  return (
    <div
      {...props}
      ref={root}
      data-slot="circuit-board"
      className={cn('@container relative w-full text-foreground', className)}
    >
      <style>{`
@keyframes circuit-pulse{from{stroke-dashoffset:1.16}to{stroke-dashoffset:-1.4}}
[data-slot=circuit-board] .circuit-pulse{stroke-dasharray:.16 3;animation:circuit-pulse var(--seconds) linear infinite}
@media (prefers-reduced-motion:reduce){[data-slot=circuit-board] .circuit-pulse{display:none}}
`}</style>
      {board ? (
        <svg
          aria-hidden="true"
          width={board.w}
          height={board.h}
          viewBox={`0 0 ${board.w} ${board.h}`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute inset-0"
        >
          {board.spare.map((trace) => (
            <g key={trace.id} stroke="var(--input)" strokeWidth="1.5">
              <path d={trace.d} />
              <circle cx={trace.end.x} cy={trace.end.y} r="3.5" fill="var(--background)" />
            </g>
          ))}
          {board.traces.map((trace, index) => {
            const on = lit === trace.id;
            return (
              <g key={trace.id}>
                <path d={trace.d} stroke="var(--input)" strokeWidth="2" />
                <path
                  d={trace.d}
                  stroke={toneOf(index)}
                  strokeWidth="2.5"
                  className="transition-opacity duration-300"
                  opacity={on ? 1 : still ? 0.55 : 0}
                />
                <path
                  d={trace.d}
                  pathLength={1}
                  stroke={toneOf(index)}
                  strokeWidth="2.5"
                  className="circuit-pulse"
                  opacity={on ? 0 : 1}
                  style={{
                    ['--seconds' as string]: `${seconds}s`,
                    animationDelay: `${(index * -seconds) / Math.max(1, parts.length) - index * 0.13}s`,
                    animationPlayState: seen ? 'running' : 'paused',
                  }}
                />
                <circle
                  cx={trace.end.x}
                  cy={trace.end.y}
                  r="4"
                  fill={on ? toneOf(index) : 'var(--background)'}
                  stroke={on ? toneOf(index) : 'var(--input)'}
                  strokeWidth="2"
                  className="transition-colors duration-300"
                />
              </g>
            );
          })}
        </svg>
      ) : null}
      <div className="relative flex justify-center pt-4 pb-24 @2xl:pb-28">
        <div className="relative px-2 py-2">
          {(['left', 'right', 'top', 'bottom'] as const).map((side) => (
            <span
              key={side}
              aria-hidden="true"
              className={cn(
                'absolute flex justify-around',
                side === 'left' || side === 'right'
                  ? 'inset-y-5 w-2 flex-col'
                  : 'inset-x-5 h-2 flex-row',
                {
                  left: 'left-0',
                  right: 'right-0',
                  top: 'top-0',
                  bottom: 'bottom-0',
                }[side],
              )}
            >
              {Array.from({ length: side === 'left' || side === 'right' ? 4 : 8 }, (_, at) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: Pins have no other name.
                  key={at}
                  className={cn(
                    'rounded-[1px] bg-input',
                    side === 'left' || side === 'right' ? 'h-1 w-2' : 'h-2 w-1',
                  )}
                />
              ))}
            </span>
          ))}
          <div
            data-chip=""
            data-part="action"
            className="relative grid min-h-16 min-w-36 place-items-center rounded-xl bg-primary px-6 font-semibold text-base text-primary-foreground shadow-lg"
          >
            <span
              aria-hidden="true"
              className="absolute top-2.5 left-2.5 size-1.5 rounded-full bg-primary-foreground/40"
            />
            {chip}
          </div>
        </div>
      </div>
      <ul className="relative grid gap-3 pl-10 @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:gap-4 @2xl:pl-0">
        {parts.map((part, index) => {
          const Tag = part.href ? 'a' : 'div';
          return (
            <li key={part.id} className="grid">
              <Tag
                {...(part.href ? { href: part.href } : {})}
                data-circuit={part.id}
                data-part="panel"
                onPointerEnter={() => setLit(part.id)}
                onPointerLeave={() => setLit(null)}
                onFocus={() => setLit(part.id)}
                onBlur={() => setLit(null)}
                className="flex flex-col items-start rounded-2xl border bg-card p-4 text-card-foreground transition-[translate] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 motion-safe:hover:-translate-y-0.5 @2xl:p-5"
              >
                {part.icon ? (
                  <span
                    aria-hidden="true"
                    className="mb-3 grid size-9 place-items-center rounded-xl bg-muted [&_svg]:size-[1.125rem]"
                    style={{ color: toneOf(index) }}
                  >
                    {part.icon}
                  </span>
                ) : null}
                <span className="font-semibold">{part.name}</span>
                {part.text ? (
                  <span className="mt-1 text-pretty text-muted-foreground text-sm leading-relaxed">
                    {part.text}
                  </span>
                ) : null}
              </Tag>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
