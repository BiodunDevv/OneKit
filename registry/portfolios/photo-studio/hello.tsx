'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, type NoteField, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';
import { holes } from './film';

function Frame({
  number,
  children,
  className,
}: {
  number: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex min-w-0 flex-col', className)}>
      <div className="flex-1 bg-background px-5 pt-5 pb-6 text-foreground sm:px-6">{children}</div>
      <span
        aria-hidden="true"
        className="pt-1.5 font-medium text-(--film-light) text-xs tabular-nums"
      >
        {number}
      </span>
    </div>
  );
}

export function Hello({ email, links, words, className }: HelloProps) {
  const ask = useNote({ email, words });
  const field = (name: NoteField) => (
    <Field
      ask={ask}
      name={name}
      rows={4}
      labelClassName="text-muted-foreground"
      inputClassName="mt-6 text-2xl font-semibold tracking-tight"
    />
  );
  return (
    <section id="contact" aria-labelledby="ask-title" className="scroll-mt-20">
      <div
        className={cn(
          'flex flex-wrap items-end justify-between gap-x-12 gap-y-6',
          className,
          'pb-10 lg:pb-14',
        )}
      >
        <h2
          id="ask-title"
          className="max-w-[11ch] text-balance font-semibold text-[clamp(2.75rem,7.5vw,7rem)] leading-[0.93] tracking-[-0.05em]"
        >
          {words.ask}
        </h2>
        <div>
          <p className="max-w-sm text-pretty text-lg text-muted-foreground">{words.askAbout}</p>
          <Ways email={email} links={links} words={words} className="mt-5" />
        </div>
      </div>
      <Rise>
        <div className="bg-(--film) py-3 text-[clamp(10px,1.3vw,18px)]">
          <span aria-hidden="true" className={holes} />
          <div className="px-4 py-4 text-base sm:px-8">
            {ask.sent ? (
              <Frame number={24}>
                <Sent ask={ask} words={words} className="min-h-56 justify-center" />
              </Frame>
            ) : (
              <form
                ref={ask.form}
                noValidate
                onSubmit={ask.submit}
                aria-labelledby="ask-title"
                className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[1fr_1fr_1.7fr_auto]"
              >
                <Frame number={24}>{field('name')}</Frame>
                <Frame number={25}>{field('email')}</Frame>
                <Frame number={26} className="sm:col-span-2 lg:col-span-1">
                  {field('message')}
                </Frame>
                <div className="grid place-items-center py-3 sm:col-span-2 lg:col-span-1 lg:px-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-background text-foreground hover:bg-background/90"
                  >
                    {words.write}
                  </Button>
                </div>
              </form>
            )}
          </div>
          <span aria-hidden="true" className={holes} />
        </div>
      </Rise>
    </section>
  );
}
