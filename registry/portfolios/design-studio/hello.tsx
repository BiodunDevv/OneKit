'use client';

import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';

const bite =
  '[mask:radial-gradient(circle_var(--hole)_at_50%_0,transparent_calc(100%-0.5px),black)]';

export function Hello({ email, links, words, className }: HelloProps) {
  const ask = useNote({ email, words });
  const risen = ask.sent ? 3 : ask.filled;
  return (
    <section
      id="contact"
      aria-labelledby="ask-title"
      className={`scroll-mt-20 px-2 sm:px-3 ${className ?? ''}`}
    >
      <Rise>
        <div className="relative isolate overflow-hidden rounded-3xl bg-(--ink) text-(--paper) [--hole:clamp(4.5rem,11vw,9.5rem)] dark:bg-card">
          <div className="mx-auto grid max-w-7xl items-start gap-x-12 gap-y-4 px-6 pt-12 sm:px-10 lg:grid-cols-2 lg:pt-16">
            <h2
              id="ask-title"
              className="max-w-[12ch] text-balance font-semibold text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.97] tracking-[-0.045em]"
            >
              {words.ask}
            </h2>
            <div className="lg:justify-self-end lg:pt-3">
              <p className="max-w-sm text-pretty text-lg">{words.askAbout}</p>
              <Ways email={email} links={links} words={words} className="mt-5" />
            </div>
          </div>
          <div className="relative mt-[calc(var(--hole)*1.1)] p-2 sm:p-3">
            <span
              aria-hidden="true"
              style={{ translate: `-50% ${-risen * 9}%` }}
              className="absolute top-2 left-1/2 -z-10 -mt-[calc(var(--hole)*0.86)] size-[calc(var(--hole)*1.72)] rounded-full bg-(--ember-via) transition-[translate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:top-3"
            />
            <div
              className={`${bite} rounded-[1.4rem] bg-background px-5 pt-[calc(var(--hole)+1.75rem)] pb-8 text-foreground sm:px-10 sm:pb-10`}
            >
              {ask.sent ? (
                <Sent
                  ask={ask}
                  words={words}
                  className="min-h-64 items-center justify-center text-center"
                />
              ) : (
                <form
                  ref={ask.form}
                  noValidate
                  onSubmit={ask.submit}
                  aria-labelledby="ask-title"
                  className="mx-auto grid max-w-5xl gap-x-10 gap-y-7 sm:grid-cols-2"
                >
                  <Field ask={ask} name="name" inputClassName="text-xl" />
                  <Field ask={ask} name="email" inputClassName="text-xl" />
                  <Field
                    ask={ask}
                    name="message"
                    rows={3}
                    className="sm:col-span-2"
                    inputClassName="text-xl"
                  />
                  <div className="sm:col-span-2 sm:justify-self-center">
                    <Button type="submit" size="lg">
                      {words.write}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Rise>
    </section>
  );
}
