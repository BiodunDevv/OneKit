import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Photo } from '../shared/photo';
import { spot } from './frames';
import type { SheetFrame } from './types';

export const develop =
  'transition-[opacity,filter] [transition-duration:500ms,1800ms] ease-out starting:invert motion-reduce:transition-none';

export const holes =
  'block h-[0.4em] bg-(--film-light) [mask:linear-gradient(90deg,transparent_0.35em,black_0.35em_0.85em,transparent_0.85em)_0_0/1.2em_100%_round_no-repeat]';

export interface FilmProps {
  frame: SheetFrame;
  number: number;
  sizes: string;
  first?: boolean;
  quiet?: boolean;
  delay?: number;
  className?: string;
  children?: ReactNode;
}

export function Film({
  frame,
  number,
  sizes,
  first,
  quiet,
  delay,
  className,
  children,
}: FilmProps) {
  return (
    <span
      className={cn('relative block bg-(--film) py-[0.4em] text-[clamp(7px,1vw,11px)]', className)}
    >
      <span aria-hidden="true" className={holes} />
      <span
        data-frame=""
        className="relative mx-[3%] my-[0.45em] block aspect-[3/2] overflow-hidden bg-(--film-light)/10"
      >
        <Photo
          photo={quiet ? { ...frame.photo, about: '' } : frame.photo}
          first={first}
          sizes={sizes}
          waiting="opacity-0 invert"
          className={develop}
          style={{ objectPosition: spot(frame.at), transitionDelay: `${delay ?? 0}ms` }}
        />
      </span>
      <span
        aria-hidden="true"
        className="mx-[5%] mb-[0.3em] block text-(--film-light) text-[1em] tabular-nums leading-none"
      >
        {number}
      </span>
      <span aria-hidden="true" className={holes} />
      {children}
    </span>
  );
}

export function Pencil({ delay = 0, className }: { delay?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 92"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
      className={cn(
        'pointer-events-none absolute -inset-x-[7%] -inset-y-[5%] z-10 h-[110%] w-[114%] overflow-visible fill-none transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.5,0,0.2,1)] [stroke-dasharray:1] [stroke-dashoffset:0] [stroke-linecap:round] starting:[stroke-dashoffset:1] motion-reduce:transition-none',
        className,
      )}
    >
      {[
        ['halo', 'stroke-(--film-light)', 6.5],
        ['line', 'stroke-(--pencil)', 3.5],
      ].map(([name, ink, width]) => (
        <path
          key={name}
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          strokeWidth={width}
          className={`${ink}`}
          d="M84 6C52 -1 9 9 5 43C2 74 38 89 67 87C98 85 118 66 115 41C112 15 79 3 45 9"
        />
      ))}
    </svg>
  );
}
