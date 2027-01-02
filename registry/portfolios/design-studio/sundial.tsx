'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { title } from './home';
import type { DesignStudioContent } from './types';

const point = (part: number) => {
  const turn = Math.PI * (1 - part);
  return { left: `${50 + Math.cos(turn) * 46}%`, top: `${100 - Math.sin(turn) * 92}%` };
};

export function Sundial({
  content,
  className,
}: {
  content: DesignStudioContent;
  className?: string;
}) {
  const { about, words } = content;
  const { questions } = about;
  const [at, setAt] = useState(0);
  const shown = questions[at];
  const place = (index: number) => (index + 0.7) / (questions.length + 0.4);
  return (
    <section aria-labelledby="questions-title" className={className}>
      <div className="text-center">
        <h2 id="questions-title" className={title}>
          {words.questions}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{words.questionsAbout}</p>
      </div>
      <div className="relative mx-auto mt-14 hidden aspect-[2.3/1] max-w-5xl overflow-visible border-border border-b lg:block">
        <svg
          viewBox="0 0 100 50"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full fill-none stroke-border"
        >
          <path
            d="M4 50A46 46 0 0 1 96 50"
            strokeWidth="1.5"
            strokeDasharray="5 7"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          aria-hidden="true"
          style={{ rotate: `${place(at) * 180}deg` }}
          className="absolute inset-x-[4%] top-full h-0 transition-[rotate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        >
          <span className="absolute top-0 left-0 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--ember-via)" />
        </span>
        <ul>
          {questions.map((item, index) => (
            <li
              key={item.id}
              style={point(place(index))}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                data-part="plain"
                aria-pressed={index === at}
                aria-label={item.question}
                onClick={() => setAt(index)}
                className="group grid size-20 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
              >
                <span
                  className={cn(
                    'size-4 rounded-full border-2 border-foreground bg-background transition-[scale] duration-200 group-hover:scale-150 motion-reduce:transition-none',
                    index === at && 'opacity-0',
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
        <div
          aria-live="polite"
          className="absolute inset-x-[20%] bottom-10 grid min-h-56 content-center text-center"
        >
          {shown ? (
            <div
              key={shown.id}
              className="transition-[opacity,translate] duration-500 ease-out motion-safe:starting:translate-y-6 motion-safe:starting:opacity-0"
            >
              <h3 className="text-balance font-semibold text-4xl tracking-[-0.035em]">
                {shown.question}
              </h3>
              <p className="mx-auto mt-4 max-w-md text-pretty text-lg text-muted-foreground">
                {shown.answer}
              </p>
            </div>
          ) : null}
        </div>
      </div>
      <ul className="mt-10 lg:hidden">
        {questions.map((item) => (
          <li key={item.id} className="border-border border-t">
            <details className="group/sun">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 font-semibold text-xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="relative h-4 w-8 shrink-0 overflow-hidden border-current border-b-2"
                >
                  <span className="absolute left-1 size-6 translate-y-4 rounded-full bg-(--ember-via) transition-[translate] duration-500 ease-out group-open/sun:translate-y-1 motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="max-w-prose text-pretty pb-6 text-lg text-muted-foreground">
                {item.answer}
              </p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
