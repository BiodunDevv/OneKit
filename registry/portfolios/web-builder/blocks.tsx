'use client';

import { useInView, useMotionValueEvent, useTransform } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Computer } from '../shared/computer';
import { Pan, useStage } from '../shared/stage';
import { useStill } from '../shared/still';
import { steppedShape } from './bar';

const across = 14;
const down = 9;
const count = across * down;
const order = Array.from({ length: count }, (_, index) => {
  const place = (index * 67 + Math.floor(index / across) * 29) % count;
  return place / count;
});

export const stepped = {
  clipPath: steppedShape,
  '--step': 'clamp(0.5rem,1.2vw,1rem)',
} as never;

function Tiles({ hidden }: { hidden: (place: number) => boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        gridTemplateColumns: `repeat(${across},1fr)`,
        gridTemplateRows: `repeat(${down},1fr)`,
      }}
      className="pointer-events-none absolute inset-0 grid"
    >
      {order.map((place, index) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: the tiles never change places
          key={index}
          style={{ background: 'var(--primary)', transitionDelay: `${Math.round(place * 420)}ms` }}
          className={cn(
            '-m-px transition-[visibility] duration-[1ms]',
            hidden(place) && 'invisible',
          )}
        />
      ))}
    </span>
  );
}

export function Blocks({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const seen = useInView(box, { once: true, amount: 0.35 });
  return (
    <div ref={box} className={cn('relative overflow-hidden', className)}>
      {children}
      {still ? null : <Tiles hidden={() => seen} />}
    </div>
  );
}

export function Swap({ at, views }: { at: number; views: ReactNode[] }) {
  const still = useStill();
  const [shown, setShown] = useState(at);
  const covered = shown !== at && !still;
  const now = still ? at : shown;
  useEffect(() => {
    if (shown === at) return;
    const timer = setTimeout(() => setShown(at), 480);
    return () => clearTimeout(timer);
  }, [at, shown]);
  return (
    <div className="relative size-full overflow-hidden bg-muted">
      {views.map((view, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: the pictures never change places
          key={index}
          aria-hidden={index !== now}
          className={cn('absolute inset-0', index !== now && 'invisible')}
        >
          {view}
        </div>
      ))}
      <Tiles hidden={() => !covered} />
    </div>
  );
}

export function Unpack({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage('start 0.6');
  const [part, setPart] = useState(0);
  useMotionValueEvent(now, 'change', (value) =>
    setPart(Math.min(1, Math.max(0, Math.round((value - 0.08) * 24) / 14))),
  );
  const pan = useTransform(now, [0, 1], [0, 1]);
  return (
    <div ref={box} className="motion-safe:h-[210svh]">
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center bg-primary px-4 py-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-24 sm:px-10">
        <div className="w-full max-w-[min(88rem,calc((100svh-9rem)*1.24))] max-sm:max-w-none">
          <Pan now={pan}>
            <Computer>
              {children}
              {still ? null : <Tiles hidden={(place) => place < part} />}
            </Computer>
          </Pan>
        </div>
      </div>
    </div>
  );
}
