'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type ScreensProps, screenWord } from '../shared/screen-row';

const arrow =
  'grid size-12 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 ease-out hover:scale-95 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:scale-90 motion-reduce:transition-none';

export function Turn({ views, label, words, className }: ScreensProps) {
  const [at, setAt] = useState(0);
  const from = useRef<number | null>(null);
  const count = views.length;
  const go = (by: number) => setAt((now) => (now + by + count) % count);
  const half = Math.floor(count / 2);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls
    <div
      role="group"
      aria-label={label}
      className={cn('relative [--w:clamp(14rem,24vw,20rem)]', className)}
    >
      <div
        onPointerDown={(event) => {
          from.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const moved = event.clientX - (from.current ?? event.clientX);
          from.current = null;
          if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          from.current = null;
        }}
        className="relative h-[calc(var(--w)*2.3)] cursor-grab touch-pan-y select-none overflow-hidden [perspective:80rem] active:cursor-grabbing"
      >
        {views.map((view, index) => {
          const off = ((index - at + half + count) % count) - half;
          const far = Math.abs(off);
          return (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
              key={index}
              aria-hidden={off !== 0}
              style={{
                transform: `translate3d(calc(var(--w) * ${Math.sign(off) * (far * 0.86 + (far ? 0.16 : 0))}), 0, calc(var(--w) * ${far * -0.62})) rotateY(${off * -24}deg)`,
                zIndex: count - far,
              }}
              className={cn(
                'absolute start-1/2 top-[calc(var(--w)*0.08)] -ms-[calc(var(--w)/2)] w-(--w) transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none [&>*]:w-full!',
                far > 2 && 'opacity-0',
              )}
            >
              {view}
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          data-part="button"
          aria-label={words.beforeScreen}
          onClick={() => go(-1)}
          className={arrow}
        >
          <ArrowLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
        </button>
        <p aria-live="polite" className="min-w-32 text-center font-medium tabular-nums">
          {screenWord(words.screen, at, count)}
        </p>
        <button
          type="button"
          data-part="button"
          aria-label={words.afterScreen}
          onClick={() => go(1)}
          className={arrow}
        >
          <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
