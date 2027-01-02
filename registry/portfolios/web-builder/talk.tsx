'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { stepped } from './blocks';
import { title } from './home';
import { Sprite } from './sprite';
import type { WebBuilderContent } from './types';

function Typed({ text, go }: { text: string; go: boolean }) {
  const still = useStill();
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (!go || still) return;
    const timer = setInterval(
      () =>
        setLength((was) => {
          if (was >= text.length) clearInterval(timer);
          return was + 2;
        }),
      24,
    );
    return () => clearInterval(timer);
  }, [go, still, text]);
  const shown = still ? text.length : length;
  return (
    <>
      {text.slice(0, shown)}
      <span className="opacity-0">{text.slice(shown)}</span>
    </>
  );
}

export function Talk({ content, className }: { content: WebBuilderContent; className?: string }) {
  const { people, questions, words } = content;
  const box = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [go, setGo] = useState(false);
  const shown = questions[at];

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setGo(true);
        watch.disconnect();
      },
      { threshold: 0.35 },
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  return (
    <section ref={box} aria-labelledby="questions-title" className={className}>
      <h2 id="questions-title" className={title}>
        {words.questions}
      </h2>
      <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
        {words.questionsAbout}
      </p>
      <div className="mt-10 grid items-stretch gap-5 lg:mt-14 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <div style={stepped} className="grid place-items-end bg-primary max-lg:hidden">
          <Sprite rows={people[0]?.picture ?? []} className="w-full" />
        </div>
        <div style={stepped} className="bg-foreground p-1.5">
          <div
            data-part="panel"
            style={stepped}
            className="flex h-full flex-col bg-card p-6 text-card-foreground sm:p-10"
          >
            <p className="flex items-center gap-3 font-semibold text-muted-foreground">
              <Sprite rows={people[0]?.picture ?? []} className="size-9 lg:hidden" />
              {content.name}
            </p>
            <div aria-live="polite" className="mt-4 min-h-36 sm:min-h-28">
              {shown ? (
                <p
                  key={shown.id}
                  className="max-w-2xl text-pretty font-medium text-xl leading-snug sm:text-2xl"
                >
                  <Typed text={shown.answer} go={go} />
                </p>
              ) : null}
            </div>
            <ul className="mt-auto grid gap-x-8 border-border border-t pt-4 sm:grid-cols-2">
              {questions.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    data-part="plain"
                    aria-pressed={index === at}
                    onClick={() => setAt(index)}
                    className={cn(
                      'group flex min-h-12 w-full items-center gap-3 text-start text-lg focus-visible:outline-2 focus-visible:outline-ring',
                      index === at
                        ? 'font-semibold'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-2.5 shrink-0 bg-primary [clip-path:polygon(0_0,34%_0,34%_17%,67%_17%,67%_34%,100%_34%,100%_66%,67%_66%,67%_83%,34%_83%,34%_100%,0_100%)]',
                        index !== at && 'opacity-0 group-hover:opacity-50',
                      )}
                    />
                    {item.question}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
