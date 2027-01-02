'use client';

import { Check, CircleHelp, Hand } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { enter, Rise } from '../shared/rise';
import { Answers } from './answers';
import { page, Two, title } from './header';
import { Hello } from './hello';
import type { AiLabContent } from './types';

const icons = { answers: Check, asks: CircleHelp, refuses: Hand };

function Doubt({ content }: { content: AiLabContent }) {
  const { doubt, words } = content;
  const [need, setNeed] = useState(70);
  const id = useId();
  const says = doubt.filter((item) => item.sure >= need).length;
  return (
    <section aria-labelledby="doubt-title" className="border-border border-t">
      <div className={`${page} py-24 lg:py-36`}>
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
          <div>
            <h2 id="doubt-title" className={title}>
              <Two text={words.doubt} />
            </h2>
            <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
              {words.doubtAbout}
            </p>
          </div>
          <div>
            <label htmlFor={id} className="flex items-baseline justify-between gap-6">
              <span id={`${id}-name`}>{words.need}</span>
              <output className="font-semibold text-5xl tabular-nums tracking-[-0.05em]">
                {need}%
              </output>
            </label>
            <input
              id={id}
              type="range"
              aria-labelledby={`${id}-name`}
              aria-valuetext={`${need}%`}
              min={10}
              max={100}
              step={5}
              value={need}
              onChange={(event) => setNeed(Number(event.target.value))}
              className="mt-4 h-11 w-full cursor-pointer accent-primary"
            />
          </div>
        </div>
        <p aria-live="polite" className="sr-only">
          {words.says.replace('{count}', String(says)).replace('{all}', String(doubt.length))}
        </p>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {doubt.map((item) => {
            const sure = item.sure >= need;
            return (
              <li
                key={item.ask}
                className={cn(
                  'flex min-h-72 flex-col rounded-3xl border p-6 transition-[background-color,border-color,color] duration-500 motion-reduce:transition-none',
                  sure
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-card-foreground',
                )}
              >
                <p className="text-sm opacity-75">
                  {words.sureOf.replace('{count}', String(item.sure))}
                </p>
                <p className="mt-3 text-balance font-semibold text-2xl leading-tight tracking-[-0.03em]">
                  {item.ask}
                </p>
                <p
                  key={String(sure)}
                  className="mt-auto text-pretty pt-8 text-lg transition-[opacity,translate] duration-400 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0"
                >
                  {sure ? item.says : words.pass}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Tests({ content }: { content: AiLabContent }) {
  const { tests, words } = content;
  return (
    <>
      <header className={`${page} pt-36 pb-16 sm:pt-44 lg:pb-24`}>
        <h1
          className={`${enter} max-w-5xl text-balance font-semibold text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-[-0.05em]`}
        >
          <Two text={words.testsTitle} />
        </h1>
        <p className={`${enter} mt-6 max-w-lg text-pretty text-lg text-muted-foreground delay-100`}>
          {words.testsAbout}
        </p>
      </header>
      <section aria-labelledby="tests-title" className={`${page} pb-24 lg:pb-36`}>
        <h2 id="tests-title" className="sr-only">
          {words.tests}
        </h2>
        <ul className="border-border border-t">
          {tests.map((test) => {
            const Icon = icons[test.does];
            return (
              <li key={test.ask} className="border-border border-b">
                <Rise className="grid items-start gap-x-10 gap-y-3 py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_10rem] lg:py-9">
                  <h3 className="text-balance font-semibold text-2xl tracking-[-0.03em] sm:text-3xl">
                    {test.ask}
                  </h3>
                  <p className="max-w-md text-pretty text-lg text-muted-foreground">{test.why}</p>
                  <p className="flex items-center gap-2.5 font-medium lg:justify-end">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid size-9 place-items-center rounded-full',
                        test.does === 'answers' ? 'bg-primary text-primary-foreground' : 'bg-muted',
                      )}
                    >
                      <Icon className="size-4.5" />
                    </span>
                    {words.does[test.does]}
                  </p>
                </Rise>
              </li>
            );
          })}
        </ul>
      </section>
      <Doubt content={content} />
      <Answers content={content} />
      <div className="border-border border-t">
        <Hello
          email={content.email}
          links={content.links}
          words={words}
          className={`${page} py-24 lg:py-36`}
        />
      </div>
    </>
  );
}
