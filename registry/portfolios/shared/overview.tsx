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

export function Widen({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.9', 'start 0.1'] });
  const clipPath = useTransform(scrollYProgress, (now) => {
    const left = (1 - now) ** 2;
    return `inset(0 calc(max(1rem, (100vw - 82rem) / 2) * ${left}) round ${24 * left}px)`;
  });
  return (
    <motion.div
      ref={box}
      style={still ? undefined : { clipPath }}
      className={cn('overflow-hidden bg-muted', className)}
    >
      {children}
    </motion.div>
  );
}

export function Peek({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const inner = useTransform(scrollYProgress, [0, 1], [1.22, 1]);
  return (
    <motion.div
      ref={box}
      aria-hidden="true"
      data-part="picture"
      style={still ? undefined : { scale }}
      className={cn(
        'mt-10 aspect-[6/5] overflow-hidden rounded-3xl bg-muted sm:aspect-[2/1] sm:[&_[data-tall]]:w-[19%]',
        className,
      )}
    >
      <motion.div className="size-full" style={still ? undefined : { scale: inner }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
