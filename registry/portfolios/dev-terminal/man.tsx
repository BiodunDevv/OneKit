'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import type { DevTerminalContent } from './types';

function Printed({ text }: { text: string }) {
  const still = useStill();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (still || count >= text.length) return;
    const timer = setTimeout(() => setCount(count + 2), 14);
    return () => clearTimeout(timer);
  }, [count, still, text.length]);
  const shown = still ? text.length : count;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        <span
          className={cn(
            'inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-(--primary)',
            shown >= text.length && 'motion-safe:animate-pulse',
          )}
        />
        <span className="invisible">{text.slice(shown)}</span>
      </span>
    </>
  );
}

export function Man({ content, className }: { content: DevTerminalContent; className?: string }) {
  const { about, words } = content;
  const { questions } = about;
  const [id, setId] = useState(questions[0]?.id);
  const shown = questions.find((item) => item.id === id);
  return (
    <section aria-labelledby="questions-title" className={className}>
      <h2 id="questions-title" className="font-semibold text-3xl tracking-tight sm:text-5xl">
        {words.questions}
      </h2>
      <p className="mt-3 text-lg text-muted-foreground">{words.questionsAbout}</p>
      <div className="mt-10 grid overflow-hidden rounded-3xl bg-(--ink) text-(--paper) lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] dark:bg-card">
        <ul className="p-3 sm:p-5">
          {questions.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                data-part="plain"
                aria-pressed={item.id === id}
                onClick={() => setId(item.id)}
                className={cn(
                  'group flex min-h-13 w-full items-center gap-3 rounded-xl px-3 py-2 text-start transition-colors focus-visible:outline-2 focus-visible:outline-current',
                  item.id === id ? 'bg-(--paper)/14' : 'opacity-75 hover:opacity-100',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'font-mono transition-[translate,opacity] duration-200 motion-reduce:transition-none',
                    item.id !== id && '-translate-x-1 opacity-0 group-hover:opacity-60',
                  )}
                >
                  &gt;
                </span>
                {item.question}
              </button>
            </li>
          ))}
        </ul>
        <div
          aria-live="polite"
          className="min-h-64 border-(--paper)/15 p-6 font-mono max-lg:border-t sm:p-10 lg:border-s"
        >
          {shown ? (
            <>
              <p className="opacity-70">$ man {shown.id}</p>
              <p className="mt-5 max-w-prose text-pretty leading-relaxed sm:text-lg">
                <Printed key={shown.id} text={shown.answer} />
              </p>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
