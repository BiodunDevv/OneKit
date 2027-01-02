'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { enter } from '../shared/rise';
import { stepped } from './blocks';
import { page } from './header';
import { Horizon } from './horizon';
import { Sprite } from './sprite';
import { Talk } from './talk';
import type { WebBuilderContent } from './types';
import { World } from './world';

export function CrewPage({ content }: { content: WebBuilderContent }) {
  const { people, words } = content;
  const [at, setAt] = useState(0);
  const shown = people[at];
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} font-semibold text-5xl leading-none tracking-[-0.04em] sm:text-7xl`}
        >
          {words.people}
        </h1>
        <p className={`${enter} mt-5 max-w-lg text-pretty text-lg text-muted-foreground delay-100`}>
          {words.peopleAbout}
        </p>
        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
          <div style={stepped} className="bg-primary">
            <div
              key={shown?.id}
              className="transition-[translate,opacity] duration-300 [transition-timing-function:steps(5)] motion-safe:starting:translate-y-1/4 motion-safe:starting:opacity-0"
            >
              <Sprite
                rows={shown?.picture ?? []}
                label={shown?.name}
                className="aspect-square w-full"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <div aria-live="polite" className="min-h-60">
              <h2 className="font-semibold text-4xl tracking-[-0.03em] sm:text-6xl">
                {shown?.name}
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">
                {shown?.job}, {shown?.city}
              </p>
              <p className="mt-6 max-w-md text-pretty text-xl leading-relaxed">{shown?.about}</p>
            </div>
            <fieldset className="mt-auto pt-8">
              <legend className="mb-3 text-muted-foreground">{words.pick}</legend>
              <div className="grid grid-cols-4 gap-3">
                {people.map((person, index) => (
                  <button
                    key={person.id}
                    type="button"
                    data-part="plain"
                    aria-label={person.name}
                    aria-pressed={index === at}
                    onClick={() => setAt(index)}
                    className={cn(
                      'outline-4 outline-transparent transition-[translate,outline-color] duration-150 [transition-timing-function:steps(2)] hover:-translate-y-1 focus-visible:outline-ring',
                      index === at && '-translate-y-2 outline-primary',
                    )}
                  >
                    <Sprite rows={person.picture} className="aspect-square w-full" />
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </div>
      <section aria-labelledby="world-title" className={`${page} pt-28 lg:pt-40`}>
        <h2
          id="world-title"
          className="text-balance font-semibold text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl"
        >
          {words.globe}
        </h2>
        <p className="mt-4 mb-10 max-w-md text-pretty text-lg text-muted-foreground">
          {words.globeAbout}
        </p>
        <Horizon>
          <World people={people} label={words.globeLabel} hint={words.globeHint} />
        </Horizon>
      </section>
      <Talk content={content} className={`${page} py-28 lg:py-40`} />
    </>
  );
}
