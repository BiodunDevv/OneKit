'use client';

import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { title } from './header';
import type { FullStackContent } from './types';

type Question = FullStackContent['about']['questions'][number];

function Request({ item, words }: { item: Question; words: FullStackContent['words'] }) {
  const [state, setState] = useState<'idle' | 'out' | 'back'>('idle');
  const still = useStill();
  const id = useId();
  useEffect(() => {
    if (state !== 'out') return;
    const timer = setTimeout(() => setState('back'), still ? 0 : 620);
    return () => clearTimeout(timer);
  }, [state, still]);
  const open = state !== 'idle';
  return (
    <li className="relative border-border border-b">
      <h3>
        <button
          type="button"
          data-part="plain"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setState(open ? 'idle' : 'out')}
          className="group grid w-full items-center gap-x-8 gap-y-1 py-6 text-start focus-visible:outline-2 focus-visible:outline-ring sm:grid-cols-[13rem_1fr_auto] sm:py-8"
        >
          <span aria-hidden="true" className="font-mono text-muted-foreground text-sm">
            <span className="font-semibold text-foreground">GET</span> /answers/{item.id}
          </span>
          <span className="text-balance font-medium text-2xl tracking-[-0.03em] sm:text-3xl">
            {item.question}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'justify-self-start rounded-md px-2.5 py-1 font-mono text-sm transition-colors duration-200',
              state === 'back'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground',
            )}
          >
            {state === 'back' ? '200 OK' : state === 'out' ? '···' : words.press200}
          </span>
        </button>
      </h3>
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-[620ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
          state === 'out' && 'scale-x-100',
          state === 'back' && 'origin-right',
        )}
      />
      <div
        id={id}
        className={cn(
          'grid transition-[grid-template-rows,visibility] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          state === 'back' ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
        )}
      >
        <p className="min-h-0 overflow-hidden">
          <span className="block max-w-prose text-pretty pb-8 text-lg text-muted-foreground leading-relaxed sm:ms-[15rem]">
            {item.answer}
          </span>
        </p>
      </div>
    </li>
  );
}

export function Requests({
  content,
  className,
}: {
  content: FullStackContent;
  className?: string;
}) {
  const { about, words } = content;
  return (
    <section aria-labelledby="questions-title" className={className}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="questions-title" className={title}>
          {words.questions}
        </h2>
        <p className="text-lg text-muted-foreground">{words.questionsAbout}</p>
      </div>
      <ul className="mt-10 border-border border-t lg:mt-16">
        {about.questions.map((item) => (
          <Request key={item.id} item={item} words={words} />
        ))}
      </ul>
    </section>
  );
}
