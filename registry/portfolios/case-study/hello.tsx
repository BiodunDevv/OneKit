'use client';

import { Send } from 'lucide-react';
import { Button } from '@/registry/ui/button';
import { Field, type NoteField, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';
import { Cutout } from './cutout';
import { page } from './paths';
import type { CaseStudyContent } from './types';

const blank =
  'field-sizing-content inline-block w-auto max-w-full border-b-2 border-foreground/30 py-0 text-center align-baseline text-[length:inherit] leading-tight tracking-[inherit] focus-visible:outline-offset-2';

export function Hello({ content }: { content: CaseStudyContent }) {
  const { email, links, words } = content;
  const ask = useNote({ email, words });
  const form = `${ask.id}-form`;
  const gap = (name: NoteField, width: string) => (
    <Field
      ask={ask}
      name={name}
      rows={1}
      className="inline-block max-w-full align-baseline"
      labelClassName="sr-only"
      inputClassName={`${blank} ${width}`}
    />
  );
  return (
    <section
      id="contact"
      aria-labelledby="ask-title"
      className={`${page} mt-24 scroll-mt-20 pb-24 lg:mt-32 lg:pb-32`}
    >
      <Rise>
        <Cutout
          className="px-6 pt-10 pb-28 sm:px-12 sm:pt-14 lg:px-16 lg:pt-20"
          notch={
            ask.sent ? (
              <span className="block size-12" />
            ) : (
              <Button type="submit" form={form} size="lg" data-part="action">
                <Send aria-hidden="true" />
                {words.write}
              </Button>
            )
          }
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:mb-16">
            <h2 id="ask-title" className="font-semibold text-xl tracking-tight">
              {words.ask}
            </h2>
            <p className="max-w-sm text-pretty text-muted-foreground">{words.askAbout}</p>
          </div>
          {ask.sent ? (
            <Sent ask={ask} words={words} className="min-h-56" />
          ) : (
            <form
              ref={ask.form}
              id={form}
              noValidate
              onSubmit={ask.submit}
              aria-labelledby="ask-title"
              className="max-w-5xl font-semibold text-[clamp(1.6rem,4.2vw,3.6rem)] leading-[1.5] tracking-[-0.035em]"
            >
              {words.letter[0]} {gap('name', 'min-w-[5ch]')}
              {words.letter[1]} {gap('message', 'min-w-[min(11ch,60vw)]')}
              {words.letter[2]} {gap('email', 'min-w-[min(9ch,55vw)]')}
              {words.letter[3]}
            </form>
          )}
          <Ways email={email} links={links} words={words} className="mt-12 lg:mt-16" />
        </Cutout>
      </Rise>
    </section>
  );
}
