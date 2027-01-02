'use client';

import { ArrowRight, ArrowRightLeft } from 'lucide-react';
import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';

const torn =
  'max-lg:[mask:radial-gradient(circle_1.1rem_at_0_var(--tear),transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_1.1rem_at_100%_var(--tear),transparent_calc(100%-0.5px),black)_intersect] max-lg:[--tear:calc(100%-17rem)] lg:[--tear:calc(100%-20rem)] lg:[mask:radial-gradient(circle_1.1rem_at_var(--tear)_0,transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_1.1rem_at_var(--tear)_100%,transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_1.1rem_at_0_50%,transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_1.1rem_at_100%_50%,transparent_calc(100%-0.5px),black)_intersect]';

export function Hello({
  email,
  links,
  words,
  name,
  className,
}: HelloProps & {
  name: string;
  words: HelloProps['words'] & { ticket: { from: string; to: string; you: string } };
}) {
  const ask = useNote({ email, words });
  const { ticket } = words;
  const you = ask.note.name.trim().split(' ')[0] || ticket.you;
  const form = `${ask.id}-form`;
  return (
    <section id="contact" aria-labelledby="ask-title" className={`scroll-mt-20 ${className ?? ''}`}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:mb-14">
        <h2
          id="ask-title"
          className="text-balance font-medium text-4xl leading-[1.04] tracking-[-0.045em] sm:text-6xl"
        >
          {words.ask}
        </h2>
        <p className="max-w-sm text-pretty text-lg text-muted-foreground">{words.askAbout}</p>
      </div>
      <Rise>
        <div className="drop-shadow-foreground/12 drop-shadow-xl dark:drop-shadow-black/50">
          <div
            className={`${torn} grid rounded-3xl bg-card text-card-foreground max-lg:grid-rows-[1fr_17rem] lg:grid-cols-[minmax(0,1fr)_20rem]`}
          >
            <div className="px-6 pt-8 pb-10 sm:px-12 sm:py-12">
              <div
                aria-hidden="true"
                className="mb-10 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-4 sm:gap-8"
              >
                <span className="min-w-0">
                  <span className="block text-muted-foreground text-sm">{ticket.from}</span>
                  <span className="block truncate font-medium text-3xl tracking-[-0.04em] sm:text-6xl">
                    {you}
                  </span>
                </span>
                <ArrowRightLeft className="mb-1 size-6 text-primary sm:mb-3 sm:size-9" />
                <span className="min-w-0 text-end">
                  <span className="block text-muted-foreground text-sm">{ticket.to}</span>
                  <span className="block truncate font-medium text-3xl tracking-[-0.04em] sm:text-6xl">
                    {name}
                  </span>
                </span>
              </div>
              {ask.sent ? (
                <Sent ask={ask} words={words} className="min-h-52" />
              ) : (
                <form
                  ref={ask.form}
                  id={form}
                  noValidate
                  onSubmit={ask.submit}
                  aria-labelledby="ask-title"
                  className="grid gap-x-10 gap-y-7 sm:grid-cols-2"
                >
                  <Field ask={ask} name="name" inputClassName="text-lg" />
                  <Field ask={ask} name="email" inputClassName="text-lg" />
                  <Field
                    ask={ask}
                    name="message"
                    rows={3}
                    className="sm:col-span-2"
                    inputClassName="text-lg"
                  />
                </form>
              )}
            </div>
            <div className="relative flex flex-col justify-between gap-6 bg-primary px-6 py-8 text-primary-foreground max-lg:rounded-b-3xl sm:px-10 lg:rounded-e-3xl lg:py-12">
              <span
                aria-hidden="true"
                className="absolute border-current/50 border-dashed max-lg:inset-x-8 max-lg:top-0 max-lg:border-t-2 lg:inset-y-8 lg:left-0 lg:border-s-2"
              />
              <Ways email={email} links={links} words={words} className="flex-col" />
              <span
                aria-hidden="true"
                className="h-14 w-full bg-current [mask:repeating-linear-gradient(90deg,black_0_3px,transparent_3px_5px,black_5px_6px,transparent_6px_10px,black_10px_15px,transparent_15px_17px)] lg:h-20"
              />
              <Button
                type="submit"
                form={form}
                size="lg"
                disabled={ask.sent}
                className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                {words.write}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Button>
            </div>
          </div>
        </div>
      </Rise>
    </section>
  );
}
