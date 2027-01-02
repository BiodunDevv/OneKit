'use client';

import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, Sent, useNote, Ways } from '../shared/note';
import { Sprite } from './sprite';

const steps =
  '[--s:0.75rem] sm:[--s:1.25rem] [clip-path:polygon(0_calc(var(--s)*2),var(--s)_calc(var(--s)*2),var(--s)_var(--s),calc(var(--s)*2)_var(--s),calc(var(--s)*2)_0,calc(100%-var(--s)*2)_0,calc(100%-var(--s)*2)_var(--s),calc(100%-var(--s))_var(--s),calc(100%-var(--s))_calc(var(--s)*2),100%_calc(var(--s)*2),100%_calc(100%-var(--s)*2),calc(100%-var(--s))_calc(100%-var(--s)*2),calc(100%-var(--s))_calc(100%-var(--s)),calc(100%-var(--s)*2)_calc(100%-var(--s)),calc(100%-var(--s)*2)_100%,calc(var(--s)*2)_100%,calc(var(--s)*2)_calc(100%-var(--s)),var(--s)_calc(100%-var(--s)),var(--s)_calc(100%-var(--s)*2),0_calc(100%-var(--s)*2))]';

export function Hello({ email, links, words, face, className }: HelloProps & { face: string[] }) {
  const ask = useNote({ email, words });
  return (
    <section id="contact" aria-labelledby="ask-title" className={`scroll-mt-20 ${className ?? ''}`}>
      <div
        className={`${steps} grid items-end gap-x-10 gap-y-8 bg-primary px-5 pt-12 pb-10 text-primary-foreground sm:px-12 sm:pt-16 sm:pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-x-0`}
      >
        <div className="flex h-full flex-col justify-between gap-8 lg:pe-10">
          <div>
            <h2
              id="ask-title"
              className="text-balance font-semibold text-4xl leading-[1.02] tracking-[-0.035em] sm:text-6xl"
            >
              {words.ask}
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-lg">{words.askAbout}</p>
            <Ways email={email} links={links} words={words} className="mt-6" />
          </div>
          <Sprite rows={face} className="size-32 sm:size-44 lg:size-60" />
        </div>
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-16 -left-10 hidden h-10 w-10 bg-background [clip-path:polygon(75%_0,100%_0,100%_100%,0_100%,0_75%,25%_75%,25%_50%,50%_50%,50%_25%,75%_25%)] lg:block"
          />
          <div className={`${steps} bg-background px-6 py-10 text-foreground sm:px-12 sm:py-14`}>
            {ask.sent ? (
              <Sent ask={ask} words={words} className="min-h-72 justify-center" />
            ) : (
              <form
                ref={ask.form}
                noValidate
                onSubmit={ask.submit}
                aria-labelledby="ask-title"
                className="grid gap-6 sm:grid-cols-2"
              >
                <Field ask={ask} name="name" inputClassName="border-b-4 text-lg" />
                <Field ask={ask} name="email" inputClassName="border-b-4 text-lg" />
                <Field
                  ask={ask}
                  name="message"
                  className="sm:col-span-2"
                  inputClassName="border-b-4 text-lg"
                />
                <Button type="submit" size="lg" className="justify-self-start sm:col-span-2">
                  {words.write}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
