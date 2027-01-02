'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { turned } from '../shared/turned';
import { page } from './header';
import { poster } from './style';
import type { Band } from './types';

const tones = [
  'bg-muted text-foreground',
  'bg-(--glaze) text-(--on-glaze)',
  'bg-background text-foreground',
];

function Strip({ item, index, now }: { item: Band; index: number; now: MotionValue<number> }) {
  const still = useStill();
  const way = index % 2 ? 1 : -1;
  const transform = useTransform(
    now,
    [0, 0.62 + index * 0.08],
    [`translate3d(${way * 46}%,0,0)`, 'translate3d(0%,0,0)'],
  );
  return (
    <li style={index === 2 ? turned : undefined} className={cn('overflow-hidden', tones[index])}>
      <motion.p
        style={still ? undefined : { transform }}
        className={cn(page, 'flex flex-wrap items-end gap-x-6 gap-y-1 py-5 sm:py-7')}
      >
        <span className={cn(poster, 'text-[clamp(4rem,15vw,15rem)] leading-[0.98]')}>
          {item.word}
        </span>{' '}
        <span className="pb-[0.5em] font-medium text-base sm:text-2xl">{item.by}</span>
      </motion.p>
    </li>
  );
}

export function Bands({ items }: { items: Band[] }) {
  const box = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 1', 'end 1'] });
  return (
    <ul ref={box}>
      {items.map((item, index) => (
        <Strip key={item.word} item={item} index={index} now={scrollYProgress} />
      ))}
    </ul>
  );
}
