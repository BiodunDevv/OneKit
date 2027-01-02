'use client';

import { useInView } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import type { CaseStudyContent } from './types';

type Change = CaseStudyContent['changes'][number];

function Line({ item, still }: { item: Change; still: boolean }) {
  const row = useRef<HTMLLIElement>(null);
  const seen = useInView(row, { margin: '0px 0px -38% 0px', once: true }) || still;
  return (
    <li
      ref={row}
      className="grid gap-x-10 gap-y-2 border-border border-t py-8 lg:grid-cols-[12rem_1fr_1fr] lg:items-baseline lg:py-11"
    >
      <p className="font-medium text-muted-foreground">{item.who}</p>
      <p className="text-balance text-2xl tracking-tight sm:text-3xl">
        <span
          className={cn(
            'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_58%] bg-no-repeat transition-[background-size,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
            seen && 'bg-[length:100%_2px] opacity-60',
          )}
        >
          {item.before}
        </span>
      </p>
      <p
        className={cn(
          'text-balance font-semibold text-2xl tracking-tight transition-[clip-path,translate] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] [transition-delay:450ms] motion-reduce:transition-none sm:text-3xl',
          seen
            ? '[clip-path:inset(-10%_-2%_-10%_0)]'
            : 'translate-x-6 [clip-path:inset(-10%_100%_-10%_0)]',
        )}
      >
        {item.after}
      </p>
    </li>
  );
}

export function Changes({ content, className }: { content: CaseStudyContent; className?: string }) {
  const { changes, words } = content;
  const still = useStill();
  return (
    <section aria-labelledby="changes-title" className={className}>
      <div className="mb-10 grid items-end gap-x-16 gap-y-4 lg:mb-14 lg:grid-cols-[7fr_5fr]">
        <h2
          id="changes-title"
          className="text-balance font-semibold text-4xl leading-[1.05] tracking-tight sm:text-6xl"
        >
          {words.changes}
        </h2>
        <p className="max-w-md text-pretty text-lg text-muted-foreground">{words.changesAbout}</p>
      </div>
      <ul className="overflow-x-clip border-border border-b">
        {changes.map((item) => (
          <Line key={item.who} item={item} still={still} />
        ))}
      </ul>
    </section>
  );
}
