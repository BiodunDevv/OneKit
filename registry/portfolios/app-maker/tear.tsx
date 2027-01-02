'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { AppMakerContent } from './types';

export function Tear({ content, className }: { content: AppMakerContent; className?: string }) {
  const { questions, words } = content;
  const [at, setAt] = useState(0);
  return (
    <section
      aria-labelledby="questions-title"
      className={cn('grid items-center gap-x-20 gap-y-12 lg:grid-cols-2', className)}
    >
      <div>
        <h2 id="questions-title" className="font-semibold text-4xl tracking-[-0.04em] sm:text-6xl">
          {words.questions}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{words.questionsAbout}</p>
        <ul className="mt-8 border-border border-t">
          {questions.map((item, index) => (
            <li key={item.id} className="border-border border-b">
              <button
                type="button"
                data-part="plain"
                aria-pressed={index === at}
                onClick={() => setAt(index)}
                className="group flex min-h-16 w-full items-center gap-4 py-3 text-start font-semibold text-xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-3 shrink-0 rounded-full border-2 border-primary transition-colors duration-200',
                    index === at && 'bg-primary',
                  )}
                />
                <span
                  className={cn(
                    'transition-colors duration-200',
                    index !== at && 'text-muted-foreground group-hover:text-foreground',
                  )}
                >
                  {item.question}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-live="polite"
        className="relative mx-auto grid aspect-[5/6] w-full max-w-sm isolate [perspective:80rem] sm:max-w-md"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-3 inset-y-0 -z-20 translate-y-4 rounded-3xl bg-muted"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-1.5 inset-y-0 -z-10 translate-y-2 rounded-3xl bg-muted shadow-sm"
        />
        {questions.map((item, index) => (
          <div
            key={item.id}
            aria-hidden={index !== at}
            style={{ zIndex: questions.length - index }}
            className={cn(
              'col-start-1 row-start-1 flex origin-top flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-lg shadow-foreground/5 transition-[transform,opacity,visibility] duration-700 ease-[cubic-bezier(0.5,0,0.2,1)] motion-reduce:transition-none',
              index < at &&
                'pointer-events-none invisible opacity-0 [transform:translate3d(-22%,70%,8rem)_rotateX(-38deg)_rotateZ(-16deg)]',
              index > at && 'invisible delay-500',
            )}
          >
            <div className="flex justify-around bg-primary px-6 py-4">
              {[0, 1, 2, 3, 4, 5].map((hole) => (
                <span
                  key={hole}
                  aria-hidden="true"
                  className="size-3.5 rounded-full bg-background"
                />
              ))}
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <p className="text-balance font-semibold text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
                {item.question}
              </p>
              <p className="mt-auto text-pretty pt-6 text-lg leading-relaxed">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
