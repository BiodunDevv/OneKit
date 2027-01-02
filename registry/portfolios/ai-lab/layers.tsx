'use client';

import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { type ReactNode, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { page, Two, title } from './header';
import type { AiLabContent } from './types';

function Sheet({
  place,
  part,
  on,
  children,
}: {
  place: number;
  part: MotionValue<number>;
  on: boolean;
  children: ReactNode;
}) {
  const transform = useTransform(
    part,
    (now) => `translateZ(${(1 - place) * (1.5 + Math.min(1, now / 0.6) * 40)}cqw)`,
  );
  return (
    <motion.div
      style={{ transform }}
      className={cn(
        'absolute inset-0 flex flex-col rounded-3xl border p-[7cqw] shadow-2xl shadow-(color:--ink)/15 transition-[background-color,color,border-color] duration-500',
        on
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-card-foreground',
      )}
    >
      {children}
    </motion.div>
  );
}

export function Layers({ content }: { content: AiLabContent }) {
  const { answer, layers, words } = content;
  const box = useRef<HTMLElement>(null);
  const [now, setNow] = useState(0);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const open = useTransform(scrollYProgress, (part) => (still ? 1 : part));
  useMotionValueEvent(scrollYProgress, 'change', (part) =>
    setNow(part < 0.42 ? 0 : part < 0.7 ? 1 : 2),
  );

  const faces: Record<(typeof layers)[number]['id'], ReactNode> = {
    words: (
      <p className="mt-auto text-balance font-semibold text-[8cqw] leading-[1.1] tracking-[-0.04em]">
        {answer.text}
      </p>
    ),
    sources: (
      <ul className="mt-auto grid gap-[2.4cqw] text-[5cqw]">
        {answer.sources.map((source) => (
          <li
            key={source}
            className="flex items-center gap-[3cqw] border-current/20 border-b pb-[2.4cqw]"
          >
            <span className="size-[2.2cqw] rounded-full bg-current" />
            {source}
          </li>
        ))}
      </ul>
    ),
    doubt: (
      <div className="mt-auto">
        <div className="flex h-[20cqw] items-end gap-[3cqw]">
          {answer.sources.map((source, index) => (
            <span
              key={source}
              className={cn(
                'flex-1 rounded-[2cqw] bg-current',
                index >= answer.sure && 'opacity-25',
              )}
              style={{ height: `${index >= answer.sure ? 34 : 100 - index * 8}%` }}
            />
          ))}
        </div>
        <p className="mt-[5cqw] font-semibold text-[6cqw]">
          {words.sure.replace('{count}', String(answer.sure))}
        </p>
      </div>
    ),
  };

  return (
    <section
      ref={box}
      aria-labelledby="layers-title"
      className={cn('relative border-border border-t', !still && 'h-[280svh]')}
    >
      <div className={cn('overflow-hidden', !still && 'sticky top-0 h-svh')}>
        <div
          className={`${page} grid h-full content-center items-center gap-x-12 gap-y-6 pt-20 pb-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:py-20`}
        >
          <div className="contents lg:block">
            <h2 id="layers-title" className={title}>
              <Two text={words.layers} />
            </h2>
            <ol className="max-lg:order-3 max-lg:grid lg:mt-12">
              {layers.map((layer, index) => (
                <li
                  key={layer.id}
                  className={cn(
                    'lg:border-border lg:border-t lg:py-5 lg:last:border-b',
                    !still &&
                      'max-lg:col-start-1 max-lg:row-start-1 max-lg:transition-opacity max-lg:duration-500',
                    !still && index !== now && 'max-lg:opacity-0 max-lg:duration-0',
                    still && 'max-lg:py-3',
                  )}
                >
                  <h3
                    className={cn(
                      'font-semibold text-2xl tracking-[-0.03em] transition-colors duration-500',
                      !still && index !== now && 'text-muted-foreground',
                    )}
                  >
                    {layer.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-pretty text-muted-foreground lg:text-lg">
                    {layer.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div
            aria-hidden="true"
            className="grid h-[46svh] place-items-center max-lg:order-2 lg:h-[72svh]"
          >
            <div className="w-[min(58vw,15rem)] [container-type:inline-size] [perspective:400rem] lg:w-[min(22rem,40svh)]">
              <div className="relative aspect-square w-full [transform-style:preserve-3d] [transform:rotateX(56deg)_rotateZ(-42deg)]">
                {layers
                  .map((layer, place) => ({ layer, place }))
                  .reverse()
                  .map(({ layer, place }) => (
                    <Sheet key={layer.id} place={place} part={open} on={place === now}>
                      {faces[layer.id]}
                    </Sheet>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
