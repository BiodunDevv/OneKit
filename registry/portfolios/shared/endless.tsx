'use client';

import { Pause, Play } from 'lucide-react';
import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from './still';

export type Shape = 'row' | 'wave' | 'arc' | 'ring' | 'focus' | 'columns';

const wide = (part: number) => `calc(var(--w) * ${part.toFixed(4)})`;
const move = (x: number, y = 0, z = 0) => `translate3d(${wide(x)},${wide(y)},${wide(z)})`;

const paths: Record<Shape, (place: number) => string> = {
  row: (place) => move(place * 1.13),
  columns: (place) => move(0, place * 2.2),
  wave: (place) => move(place * 1.14, Math.sin(place * Math.PI * 0.5) * 0.13),
  arc: (place) => {
    const turn = place * 0.145;
    return `${move(Math.sin(turn) * 7.8, (1 - Math.cos(turn)) * 7.8)} rotate(${turn.toFixed(4)}rad)`;
  },
  ring: (place) => {
    const turn = place * 0.19;
    return `${move(Math.sin(turn) * 5.9, 0, (1 - Math.cos(turn)) * 5.9)} rotateY(${(-turn).toFixed(4)}rad)`;
  },
  focus: (place) =>
    `${move(place * 0.88 + Math.tanh(place * 2) * 0.15)} scale(${(0.76 + 0.28 * Math.exp(-(place ** 2) / 0.5)).toFixed(4)})`,
};

const framesOf = (name: string, shape: Shape, count: number) => {
  const steps = shape === 'row' || shape === 'columns' ? 1 : count * 6;
  const lines = Array.from({ length: steps + 1 }, (_, step) => {
    const part = step / steps;
    return `${(part * 100).toFixed(3)}%{transform:${paths[shape]((0.5 - part) * count)}}`;
  });
  return `@keyframes ${name}{${lines.join('')}}`;
};

interface TrackProps {
  views: ReactNode[];
  shape: Shape;
  pace: number;
  runs: boolean;
  back?: boolean;
}

function Track({ views, shape, pace, runs, back }: TrackProps) {
  const name = `ok-endless-${useId().replace(/[^a-z0-9]/gi, '')}`;
  const least = shape === 'columns' ? 4 : 10;
  const count = Math.ceil(least / views.length) * views.length;
  return (
    <>
      <style>{framesOf(name, shape, count)}</style>
      {Array.from({ length: count }, (_, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
          key={index}
          aria-hidden={index >= views.length || undefined}
          className={cn(
            'absolute start-1/2 top-(--top,0px) -ms-[calc(var(--w)/2)] w-(--w) shrink-0 will-change-transform [&>*]:w-full! motion-reduce:static motion-reduce:m-0 motion-reduce:[animation:none!important]',
            index >= views.length && 'motion-reduce:hidden',
          )}
          style={{
            animation: `${name} ${count * pace}s linear ${(-(index + 0.5) * pace).toFixed(2)}s infinite ${back ? 'reverse' : 'normal'}`,
            animationPlayState: runs ? 'running' : 'paused',
          }}
        >
          {views[index % views.length]}
        </div>
      ))}
    </>
  );
}

export interface EndlessProps {
  views: ReactNode[];
  label: string;
  words: { pauseScreens: string; playScreens: string };
  shape?: Shape;
  pace?: number;
  className?: string;
}

const heights: Record<Shape, string> = {
  row: 'h-[calc(var(--w)*2.3)]',
  wave: 'h-[calc(var(--w)*2.5)] [--top:calc(var(--w)*0.2)]',
  arc: 'h-[calc(var(--w)*2.55)] [--top:calc(var(--w)*0.1)]',
  ring: 'h-[calc(var(--w)*3)] [perspective:calc(var(--w)*6)] [--top:calc(var(--w)*0.45)]',
  focus: 'h-[calc(var(--w)*2.45)] [--top:calc(var(--w)*0.17)]',
  columns: 'h-[min(84svh,46rem)]',
};

export function Endless({ views, label, words, shape = 'row', pace = 6, className }: EndlessProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [stopped, setStopped] = useState(false);
  const still = useStill();
  const runs = near && !stopped;

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const watch = new IntersectionObserver(([entry]) => setNear(!!entry?.isIntersecting), {
      rootMargin: '120px 0px',
    });
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  const columns = [3, 0, 1, 2, 4].map((place) => ({
    place,
    views: [0, 1].map((step) => views[(place * 2 + step) % views.length]),
  }));

  return (
    <div className={cn('relative [--w:clamp(12rem,21vw,18rem)]', className)}>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls */}
      <div
        ref={box}
        role="group"
        aria-label={label}
        tabIndex={still ? 0 : undefined}
        className={cn(
          'relative overflow-hidden focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 motion-reduce:flex motion-reduce:h-auto motion-reduce:gap-8 motion-reduce:overflow-x-auto motion-reduce:px-8 motion-reduce:py-6',
          heights[shape],
        )}
      >
        {shape === 'columns' ? (
          <>
            <div
              className="absolute inset-0 flex justify-center gap-[calc(var(--w)*0.14)] motion-safe:rotate-(--tilt,0deg) motion-safe:scale-(--near,1) motion-reduce:hidden"
              style={{ '--top': 'calc(50% - var(--w) * 1.04)' } as CSSProperties}
            >
              {columns.map((column) => (
                <div
                  key={column.place}
                  aria-hidden={column.place * 2 >= views.length || undefined}
                  className={cn('relative w-(--w) shrink-0', column.place > 2 && 'max-lg:hidden')}
                >
                  <Track
                    views={column.views}
                    shape="columns"
                    pace={pace * (1.6 + column.place * 0.14)}
                    runs={runs}
                    back={column.place % 3 === 1}
                  />
                </div>
              ))}
            </div>
            <div className="hidden gap-8 motion-reduce:flex">
              {views.map((view, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
                <div key={index} className="w-(--w) shrink-0 [&>*]:w-full!">
                  {view}
                </div>
              ))}
            </div>
          </>
        ) : (
          <Track views={views} shape={shape} pace={pace} runs={runs} />
        )}
      </div>
      <button
        type="button"
        data-part="button"
        aria-pressed={stopped}
        aria-label={stopped ? words.playScreens : words.pauseScreens}
        onClick={() => setStopped(!stopped)}
        className="absolute end-4 bottom-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-background text-foreground transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:scale-95 motion-reduce:hidden sm:end-8 sm:bottom-8"
      >
        {stopped ? (
          <Play aria-hidden="true" className="size-4 fill-current" />
        ) : (
          <Pause aria-hidden="true" className="size-4 fill-current" />
        )}
      </button>
    </div>
  );
}
