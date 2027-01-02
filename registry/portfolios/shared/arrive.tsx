'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { Detail } from './detail';
import { Lit } from './lit';
import { Rise } from './rise';
import { useStill } from './still';

export function Opening({
  detail,
  className,
  textClassName,
}: {
  detail: Detail;
  className?: string;
  textClassName?: string;
}) {
  return (
    <div className={cn('grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_2.4fr]', className)}>
      <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-6 lg:grid-cols-1">
        {detail.facts.map(([name, value]) => (
          <div key={name}>
            <dt className="text-muted-foreground text-sm">{name}</dt>
            <dd className="mt-0.5 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <Lit
        text={detail.opening}
        className={cn(
          'text-pretty font-semibold text-[clamp(1.85rem,4.1vw,4rem)] leading-[1.1] tracking-[-0.035em]',
          textClassName,
        )}
      />
    </div>
  );
}

export function Notes({ detail, className }: { detail: Detail; className?: string }) {
  return (
    <ul className={cn('grid gap-x-10 gap-y-8 md:grid-cols-3', className)}>
      {detail.desk.notes.map((note, place) => (
        <li key={note.title}>
          <Rise delay={place * 90}>
            <h3 className="font-semibold text-xl tracking-tight">{note.title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">{note.text}</p>
          </Rise>
        </li>
      ))}
    </ul>
  );
}

const ways = {
  wipe: (left: number) => ({ clipPath: `inset(0 ${left * 100}% 0 0)`, transform: 'none' }),
  lines: (left: number) => ({
    clipPath: `inset(0 0 ${Math.ceil(left * 9) * (100 / 9)}% 0)`,
    transform: 'none',
  }),
  dawn: (left: number) => ({
    clipPath: `circle(${12 + (1 - left) * 110}% at 50% 100%)`,
    transform: 'none',
  }),
  page: (left: number) => ({
    clipPath: 'none',
    transform: `perspective(90rem) rotateX(${left * -42}deg)`,
  }),
  shutter: (left: number) => ({ clipPath: `inset(0 ${left * 49}%)`, transform: 'none' }),
  ride: (left: number) => ({ clipPath: 'none', transform: `translate3d(${left * 34}%, 0, 0)` }),
  lid: (left: number) => ({
    clipPath: 'none',
    transform: `perspective(90rem) rotateX(${left * 52}deg)`,
  }),
};

export type Way = keyof typeof ways;

export function Arrive({
  way,
  children,
  className,
}: {
  way: Way;
  children: ReactNode;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.95', 'start 0.25'] });
  const left = useTransform(scrollYProgress, (now) => (1 - now) ** 2);
  const clipPath = useTransform(left, (value) => ways[way](value).clipPath);
  const transform = useTransform(left, (value) => ways[way](value).transform);
  return (
    <div ref={box} className={cn('overflow-clip', className)}>
      <motion.div
        aria-hidden="true"
        data-part="picture"
        style={still ? undefined : { clipPath, transform }}
        className={cn(
          'size-full overflow-hidden rounded-[inherit] bg-muted',
          way === 'lid' ? 'origin-bottom' : 'origin-top',
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}
