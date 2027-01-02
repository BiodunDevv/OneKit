'use client';

import { useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { page } from './paths';
import type { CaseStudyContent } from './types';

export function Edit({ content }: { content: CaseStudyContent }) {
  const { draft, labels } = content.method;
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const [round, setRound] = useState(0);
  const last = Math.max(...draft.map((piece) => piece.cut ?? 0));
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (part) =>
    setRound(Math.min(last, Math.floor(part * (last + 1.4)))),
  );
  const now = still ? last : round;
  return (
    <section ref={box} aria-label={labels[last]} className="my-16 motion-safe:h-[320svh] lg:my-24">
      <div className="grid items-center motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className={page}>
          <p aria-hidden="true" className="mb-6 font-medium text-muted-foreground">
            {labels[now]}
          </p>
          <p className="text-pretty font-semibold text-[clamp(1.5rem,4.2vw,3.5rem)] leading-[1.35] tracking-tight">
            {draft.map((piece) => {
              const gone = piece.cut !== undefined && piece.cut <= now;
              return (
                <span key={piece.text}>
                  <span
                    aria-hidden={gone || undefined}
                    className={cn(
                      'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_0.07em] bg-[position:0_58%] bg-no-repeat transition-[background-size,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
                      gone && 'bg-[length:100%_0.07em] opacity-20',
                    )}
                  >
                    {piece.text}
                  </span>{' '}
                </span>
              );
            })}
          </p>
          <div aria-hidden="true" className="mt-10 flex gap-2">
            {labels.map((label, index) => (
              <span
                key={label}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-500',
                  index <= now ? 'bg-primary' : 'bg-foreground/12',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
