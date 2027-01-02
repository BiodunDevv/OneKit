'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { poster } from './style';
import type { Station, Thing } from './types';

const edge = { stroke: 'var(--line)', strokeWidth: 3, strokeLinejoin: 'round' } as const;
const tone = {
  top: 'var(--sheet)',
  left: 'color-mix(in oklab, var(--sheet) 74%, var(--line))',
  right: 'color-mix(in oklab, var(--sheet) 50%, var(--line))',
  lit: 'var(--accent-art)',
  litLeft: 'color-mix(in oklab, var(--accent-art) 78%, var(--line))',
  litRight: 'color-mix(in oklab, var(--accent-art) 58%, var(--line))',
};

function Block({
  y = 0,
  h = 20,
  w = 62,
  lit,
}: {
  y?: number;
  h?: number;
  w?: number;
  lit?: boolean;
}) {
  const d = w / 2;
  return (
    <g transform={`translate(0 ${-y})`} {...edge}>
      <path fill={lit ? tone.litLeft : tone.left} d={`M${-w} ${-h}V0L0 ${d}V${d - h}Z`} />
      <path fill={lit ? tone.litRight : tone.right} d={`M${w} ${-h}V0L0 ${d}V${d - h}Z`} />
      <path
        fill={lit ? tone.lit : tone.top}
        d={`M0 ${-d - h}L${w} ${-h}L0 ${d - h}L${-w} ${-h}Z`}
      />
    </g>
  );
}

const things: Record<Thing, React.ReactNode> = {
  phone: (
    <>
      <Block w={46} h={9} />
      <path fill={tone.lit} d="M0 -26L34 -9L0 8L-34 -9Z" />
      <path
        fill="none"
        stroke={tone.top}
        strokeWidth={4}
        strokeLinecap="round"
        d="M-14 -9L4 -18M-5 -4L13 -13"
      />
    </>
  ),
  screen: (
    <>
      <Block w={34} h={6} />
      <path {...edge} fill={tone.right} d="M46 -98L54 -94V-34L46 -36Z" />
      <path {...edge} fill={tone.top} d="M-46 -52L46 -98V-36L-46 10Z" />
      <path fill={tone.lit} d="M-36 -44L36 -80V-62L-36 -26Z" />
      <path
        fill="none"
        stroke={tone.left}
        strokeWidth={5}
        strokeLinecap="round"
        d="M-34 -14L10 -36M-34 -2L26 -32"
      />
    </>
  ),
  server: (
    <>
      <Block h={22} />
      <Block y={27} h={22} />
      <Block y={54} h={22} lit />
      <g fill={tone.lit}>
        <circle cx="-44" cy="-2" r="4" />
        <circle cx="-44" cy="-29" r="4" />
      </g>
    </>
  ),
  store: (
    <g {...edge}>
      <path fill={tone.left} d="M-46 -62V2C-46 32 46 32 46 2V-62Z" />
      <path fill={tone.right} d="M8 -40V24C30 23 46 15 46 2V-62Z" />
      <path fill="none" d="M-46 -40C-46 -10 46 -10 46 -40M-46 -19C-46 11 46 11 46 -19" />
      <ellipse cx="0" cy="-62" rx="46" ry="23" fill={tone.top} />
      <ellipse cx="0" cy="-62" rx="18" ry="9" fill={tone.lit} />
    </g>
  ),
  queue: (
    <>
      <g transform="translate(-30 -14)">
        <Block w={30} h={22} />
      </g>
      <g transform="translate(2 2)">
        <Block w={30} h={22} />
      </g>
      <g transform="translate(34 18)">
        <Block w={30} h={22} lit />
      </g>
    </>
  ),
};

const spots = [
  [150, 260],
  [380, 145],
  [610, 260],
  [380, 375],
] as const;
const labels = [
  'left-[3%] top-[70%]',
  'left-[62%] top-[6%]',
  'left-[70%] top-[72%]',
  'left-[30%] top-[91%]',
];

export function System({ parts, live }: { parts: Station[]; live?: boolean }) {
  const dot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = dot.current;
    if (!node?.animate || !live || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stops = [...spots, spots[0]].map(([x, y]) => ({
      transform: `translate3d(${(x / 760) * 100}%, ${(y / 500) * 100}%, 0)`,
    }));
    const run = node.animate(stops, { duration: 5200, iterations: Number.POSITIVE_INFINITY });
    const watch = new IntersectionObserver(([entry]) =>
      entry?.isIntersecting ? run.play() : run.pause(),
    );
    watch.observe(node);
    return () => {
      watch.disconnect();
      run.cancel();
    };
  }, [live]);

  return (
    <div className="relative mx-auto aspect-[760/500] w-full max-w-4xl">
      <svg viewBox="0 0 760 500" aria-hidden="true" className="absolute inset-0 size-full">
        <path
          d="M150 260L380 145L610 260L380 375Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="10 9"
          opacity="0.55"
        />
        {spots.map(([x, y], index) => (
          <path
            // biome-ignore lint/suspicious/noArrayIndexKey: the places never change
            key={index}
            d={`M${x} ${y - 52}L${x + 104} ${y}L${x} ${y + 52}L${x - 104} ${y}Z`}
            fill="var(--muted)"
            stroke="var(--border)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <span
        ref={dot}
        aria-hidden="true"
        className="absolute inset-0 motion-reduce:hidden [&>span]:-translate-1/2"
      >
        {live ? <span className="absolute top-0 left-0 size-3 rounded-full bg-(--glaze)" /> : null}
      </span>
      <svg viewBox="0 0 760 500" aria-hidden="true" className="absolute inset-0 size-full">
        {parts.map((part, index) => {
          const [x, y] = spots[index] ?? [0, 0];
          return (
            <g key={part.name} transform={`translate(${x} ${y})`}>
              <g
                style={{ transitionDelay: live ? `${120 + index * 90}ms` : '0ms' }}
                className={cn(
                  'transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                  !live && '-translate-y-16 opacity-0',
                )}
              >
                {things[part.thing]}
              </g>
            </g>
          );
        })}
      </svg>
      <ul>
        {parts.map((part, index) => (
          <li
            key={part.name}
            style={{ transitionDelay: live ? `${260 + index * 90}ms` : '0ms' }}
            className={cn(
              'absolute max-w-[34%] transition-opacity duration-500 motion-reduce:transition-none',
              !live && 'opacity-0',
              labels[index],
            )}
          >
            <span className={cn(poster, 'block text-base leading-tight sm:text-2xl')}>
              {part.name}
            </span>
            <span className="block text-muted-foreground text-xs sm:text-sm">{part.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
