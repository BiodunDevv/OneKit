'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import type { CaseStudyContent } from './types';

const places = [
  { left: 0, top: 4, width: 27, turn: -2 },
  { left: 36, top: 0, width: 24, turn: 1.4 },
  { left: 70, top: 7, width: 28, turn: -1.2 },
  { left: 60, top: 50, width: 26, turn: 1.8 },
  { left: 23, top: 47, width: 30, turn: -1.5 },
] as const;
const pins = places.map(({ left, top, width }) => ({
  x: (left + width / 2) * 1.6,
  y: (top + 2.5) * 0.9,
}));
const thread = pins
  .map(({ x, y }, index) => {
    const from = pins[index - 1];
    return from ? `Q${(from.x + x) / 2} ${Math.max(from.y, y) + 8} ${x} ${y}` : `M${x} ${y}`;
  })
  .join('');

function Note({
  index,
  count,
  now,
  still,
  item,
}: {
  index: number;
  count: number;
  now: MotionValue<number>;
  still: boolean;
  item: CaseStudyContent['board'][number];
}) {
  const place = places[index] ?? places[0];
  const from = (index / count) * 0.82;
  const opacity = useTransform(now, [from, from + 0.1], [0, 1]);
  const y = useTransform(now, [from, from + 0.16], [36, 0]);
  const last = index === count - 1;
  return (
    <motion.li
      style={
        {
          '--left': `${place.left}%`,
          '--top': `${place.top}%`,
          '--width': `${place.width}%`,
          '--turn': `${place.turn}deg`,
          ...(still ? {} : { opacity, y }),
        } as never
      }
      className="relative lg:absolute lg:top-(--top) lg:left-(--left) lg:w-(--width)"
    >
      <div
        data-part="card"
        className={cn(
          'relative rounded-2xl border border-border p-6 pt-9 lg:rotate-(--turn)',
          last ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-3 left-1/2 size-3 -translate-x-1/2 rounded-full',
            last ? 'bg-primary-foreground' : 'bg-primary',
          )}
        />
        <p className={cn('text-sm', last ? 'opacity-85' : 'text-muted-foreground')}>{item.kind}</p>
        <p className="mt-2 text-pretty font-medium text-lg leading-snug">{item.text}</p>
      </div>
    </motion.li>
  );
}

export function Board({ content, className }: { content: CaseStudyContent; className?: string }) {
  const { board, words } = content;
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.8', 'end 0.85'] });
  return (
    <section aria-labelledby="board-title" className={className}>
      <h2
        id="board-title"
        className="max-w-3xl text-balance font-semibold text-4xl leading-[1.05] tracking-tight sm:text-6xl"
      >
        {words.board}
      </h2>
      <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">{words.boardAbout}</p>
      <div ref={box} className="relative isolate mt-12 lg:mt-16 lg:aspect-[16/9]">
        <svg
          viewBox="0 0 160 90"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible max-lg:hidden"
        >
          <motion.path
            d={thread}
            pathLength={still ? 1 : undefined}
            style={still ? undefined : { pathLength: scrollYProgress }}
            className="fill-none stroke-primary [stroke-width:0.28]"
          />
        </svg>
        <motion.span
          aria-hidden="true"
          style={still ? undefined : { scaleY: scrollYProgress }}
          className="absolute inset-y-0 left-1/2 -z-10 w-0.5 origin-top bg-primary lg:hidden"
        />
        <ol className="grid gap-7 lg:contents">
          {board.map((item, index) => (
            <Note
              key={item.text}
              index={index}
              count={board.length}
              now={scrollYProgress}
              still={still}
              item={item}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
