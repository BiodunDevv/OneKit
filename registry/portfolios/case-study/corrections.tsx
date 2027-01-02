'use client';

import { Check, PencilLine } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import type { CaseStudyContent } from './types';

type Question = CaseStudyContent['about']['questions'][number];

function Item({ item, words }: { item: Question; words: CaseStudyContent['words'] }) {
  const [right, setRight] = useState(false);
  const id = useId();
  return (
    <li className="flex flex-col border-border border-t pt-6">
      <h3 className="text-balance font-semibold text-2xl tracking-tight">{item.question}</h3>
      <p className="mt-5 text-muted-foreground text-sm">{words.usual}</p>
      <p className="mt-1 text-lg">
        <span
          className={cn(
            'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_58%] bg-no-repeat transition-[background-size,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
            right && 'bg-[length:100%_2px] opacity-55',
          )}
        >
          {item.usual}
        </span>
      </p>
      <div
        id={id}
        className={cn(
          'grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          right ? 'visible grid-rows-[1fr] delay-300' : 'invisible grid-rows-[0fr]',
        )}
      >
        <p className="min-h-0 overflow-hidden">
          <span className="block max-w-prose text-pretty pt-3 font-medium text-lg leading-relaxed">
            {item.answer}
          </span>
        </p>
      </div>
      <button
        type="button"
        data-part="plain"
        aria-expanded={right}
        aria-controls={id}
        onClick={() => setRight(!right)}
        className="mt-3 inline-flex min-h-11 items-center gap-2 self-start rounded-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
      >
        {right ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <PencilLine aria-hidden="true" className="size-4" />
        )}
        {right ? words.undoAnswer : words.fixAnswer}
        <span className="sr-only">: {item.question}</span>
      </button>
    </li>
  );
}

export function Corrections({
  content,
  className,
}: {
  content: CaseStudyContent;
  className?: string;
}) {
  const { about, words } = content;
  return (
    <section aria-labelledby="questions-title" className={className}>
      <h2 id="questions-title" className="font-semibold text-3xl tracking-tight sm:text-5xl">
        {words.questions}
      </h2>
      <p className="mt-3 text-lg text-muted-foreground">{words.questionsAbout}</p>
      <ul className="mt-10 grid items-start gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-2">
        {about.questions.map((item) => (
          <Item key={item.id} item={item} words={words} />
        ))}
      </ul>
    </section>
  );
}
