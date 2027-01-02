'use client';

import { Send } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Field, Sent, useNote, Ways } from '../shared/note';
import { Big } from './big';
import { Head } from './head';
import { page } from './header';
import { poster } from './style';
import type { DualContent } from './types';

export function Hello({ content, first = 0 }: { content: DualContent; first?: number }) {
  const { email, links, sides, words } = content;
  const [to, setTo] = useState(first);
  const id = useId();
  const ask = useNote({ email, words: { ...words, subject: words.subjects[to] ?? words.subject } });
  return (
    <section
      id="contact"
      aria-labelledby="ask-title"
      className="scroll-mt-16 overflow-hidden bg-(--glaze) text-(--on-glaze)"
    >
      <div
        className={cn(
          page,
          'grid items-center gap-x-16 gap-y-10 py-20 lg:grid-cols-[4fr_7fr] lg:py-28',
        )}
      >
        <div className="flex h-full flex-col">
          <Big
            id="ask-title"
            lines={words.helloTitle}
            className="text-[clamp(3rem,7.4vw,7.5rem)]"
          />
          <p className="mt-5 max-w-sm text-pretty text-lg">{words.askAbout}</p>
          <div className="mt-auto pt-8">
            <Ways email={email} links={links} words={words} />
          </div>
        </div>
        <div className="-rotate-1 bg-background text-foreground shadow-2xl shadow-foreground/25 [--on-glaze:var(--background)]">
          {ask.sent ? (
            <Sent ask={ask} words={words} className="min-h-96 p-6 sm:p-12" />
          ) : (
            <form
              ref={ask.form}
              noValidate
              onSubmit={ask.submit}
              aria-labelledby="ask-title"
              className="grid sm:grid-cols-[6fr_5fr]"
            >
              <div className="p-6 sm:p-9">
                <Field ask={ask} name="message" rows={6} inputClassName="text-lg leading-relaxed" />
                <button
                  type="submit"
                  className="mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-6 font-medium text-background text-sm transition-[scale] duration-150 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
                >
                  {words.write}
                  <Send aria-hidden="true" className="size-4" />
                </button>
              </div>
              <div className="flex flex-col gap-6 border-border p-6 max-sm:-order-1 max-sm:border-b sm:border-s sm:p-9">
                <fieldset>
                  <legend className="font-medium text-sm">{words.to}</legend>
                  <div className="mt-3 flex gap-3">
                    {sides.map((side, index) => (
                      <label
                        key={side.id}
                        className={cn(
                          'relative w-1/2 max-w-32 cursor-pointer border-2 border-dashed p-1.5 transition-[border-color,rotate] duration-300 has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-4 motion-reduce:transition-none',
                          index === to ? 'rotate-3 border-foreground' : 'border-border',
                        )}
                      >
                        <input
                          type="radio"
                          name={`${id}to`}
                          checked={index === to}
                          onChange={() => setTo(index)}
                          className="absolute inset-0 cursor-pointer appearance-none opacity-0"
                        />
                        <span
                          className={cn(
                            'block aspect-[5/6] overflow-hidden px-2 pt-2 transition-colors duration-300',
                            index === to ? 'bg-foreground' : 'bg-muted',
                          )}
                        >
                          <Head craft={side.craft} />
                        </span>
                        <span className={cn(poster, 'mt-1.5 block text-center text-sm')}>
                          {side.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Field ask={ask} name="name" inputClassName="text-lg" />
                <Field ask={ask} name="email" inputClassName="text-lg" />
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
