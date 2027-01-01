'use client';

import { BookOpen, CalendarDays, Moon, RotateCcw, Search } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { ThinkingOrb } from '@/registry/ui/thinking-orb';
import { Rise } from '../shared/rise';
import { page, Two, title } from './header';
import type { NightShiftContent } from './types';

export function Promises({ content }: { content: NightShiftContent }) {
  const { promises, words } = content;
  const [moved, setMoved] = useState(true);

  const pictures: Record<(typeof promises)[number]['id'], ReactNode> = {
    unsure: (
      <div className="grid w-full max-w-xs gap-3">
        <p className="ms-auto flex items-center gap-2 rounded-3xl rounded-ee-none bg-primary px-4 py-2.5 text-primary-foreground">
          <Search aria-hidden="true" className="size-4" />
          {words.look}
        </p>
        <p className="rounded-3xl rounded-es-none bg-background px-4 py-2.5">{words.unsure}</p>
      </div>
    ),
    undo: (
      <div className="flex w-full max-w-xs items-center gap-3 rounded-2xl bg-background p-3">
        <CalendarDays aria-hidden="true" className="ms-1 size-5 shrink-0" />
        <p
          aria-live="polite"
          className={cn(
            'flex-1 font-medium transition-colors',
            !moved && 'text-muted-foreground line-through',
          )}
        >
          {words.moved}
        </p>
        <Button variant="outline" onClick={() => setMoved(!moved)}>
          <RotateCcw aria-hidden="true" className={cn(!moved && '-scale-x-100')} />
          {moved ? words.undo : words.redo}
        </Button>
      </div>
    ),
    source: (
      <div className="relative w-full max-w-xs rounded-2xl bg-background p-5">
        {[94, 100, 88, 97].map((width, line) => (
          <span
            key={width}
            className={cn(
              'mb-3 block h-2.5 rounded-full',
              line === 2 ? 'bg-primary' : 'bg-foreground/10',
            )}
            style={{ width: `${width}%` }}
          />
        ))}
        <p className="mt-5 flex items-center gap-2 font-medium">
          <BookOpen aria-hidden="true" className="size-4" />
          {words.page}
        </p>
      </div>
    ),
    quiet: (
      <div className="grid justify-items-center gap-3">
        <ThinkingOrb state="idle" size={104} speed={0.5} label={words.quiet} />
        <p className="flex items-center gap-2 text-muted-foreground">
          <Moon aria-hidden="true" className="size-4" />
          {words.quiet}
        </p>
      </div>
    ),
  };

  return (
    <section aria-labelledby="promises-title" className="border-border border-t">
      <div className={`${page} py-24 lg:py-36`}>
        <Rise>
          <h2 id="promises-title" className={title}>
            <Two text={words.promises} />
          </h2>
        </Rise>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-20 lg:gap-5">
          {promises.map((promise, place) => (
            <li key={promise.id} className="grid">
              <Rise delay={(place % 2) * 90} className="grid">
                <div
                  data-part="panel"
                  className="flex flex-col rounded-3xl border border-border bg-card p-3 text-card-foreground"
                >
                  <div className="grid h-64 place-items-center rounded-2xl bg-muted p-6 sm:h-72">
                    {pictures[promise.id]}
                  </div>
                  <div className="p-4 pt-6 sm:p-5 sm:pt-7">
                    <h3 className="text-balance font-semibold text-2xl tracking-[-0.03em]">
                      {promise.title}
                    </h3>
                    <p className="mt-2 text-pretty text-lg text-muted-foreground">{promise.text}</p>
                  </div>
                </div>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
