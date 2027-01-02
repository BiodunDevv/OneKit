'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { bigCut, cutButton } from './cut';
import { serif } from './header';
import { Scene } from './scene';
import type { SecureDevContent } from './types';

export function Sayings({ content }: { content: SecureDevContent }) {
  const { sayings, words } = content;
  const [at, setAt] = useState(0);
  const shown = sayings[at];
  const go = (step: number) => setAt((at + step + sayings.length) % sayings.length);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-0">
      <div className={`${bigCut} aspect-[5/6] max-lg:max-h-[26rem] max-lg:w-full`}>
        <Scene name="print" wide={520} tall={620} />
      </div>
      <div className="relative flex flex-col border-border lg:ms-10 lg:border-s lg:ps-10">
        <h2 id="sayings-title" className="text-muted-foreground">
          {words.sayings}
        </h2>
        <div aria-live="polite" className="mt-6 min-h-64 sm:min-h-52">
          {shown ? (
            <figure key={shown.id}>
              <blockquote
                className={`${serif} text-pretty text-3xl leading-[1.22] tracking-[-0.02em] sm:text-[2.6rem]`}
              >
                {shown.text.split(' ').map((word, index) => (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: the words never change places
                    key={index}
                    style={{ transitionDelay: `${index * 24}ms` }}
                    className="inline-block whitespace-pre transition-[opacity,translate,filter] duration-500 ease-out motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0 motion-safe:starting:blur-xs"
                  >
                    {word}{' '}
                  </span>
                ))}
              </blockquote>
              <figcaption className="mt-6 text-muted-foreground">{shown.when}</figcaption>
            </figure>
          ) : null}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-8">
          <Button
            variant="outline"
            aria-label={words.before}
            onClick={() => go(-1)}
            className={`${cutButton} size-11 p-0`}
          >
            <ArrowLeft aria-hidden="true" className="rtl:rotate-180" />
          </Button>
          <Button
            variant="outline"
            aria-label={words.after}
            onClick={() => go(1)}
            className={`${cutButton} size-11 p-0`}
          >
            <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
          </Button>
          <span aria-hidden="true" className="ms-3 flex gap-1.5">
            {sayings.map((item, index) => (
              <span
                key={item.id}
                className={cn(
                  'h-1.5 transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none',
                  index === at ? 'w-8 bg-primary' : 'w-3 bg-foreground/15',
                )}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
