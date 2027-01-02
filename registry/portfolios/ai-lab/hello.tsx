'use client';

import { ArrowUp, Pencil } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, type NoteField, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';

const asks: NoteField[] = ['name', 'message', 'email'];
const bite =
  '[mask:radial-gradient(circle_var(--moon)_at_calc(100%-var(--moon)*0.55)_calc(var(--moon)*0.55),transparent_calc(100%-0.5px),black)]';
const bubble =
  'max-w-[85%] rounded-3xl px-5 py-3 text-pretty text-lg leading-snug transition-[opacity,translate] duration-500 motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0';

export function Hello({
  email,
  links,
  words,
  className,
}: HelloProps & {
  words: HelloProps['words'] & {
    chat: Record<NoteField, string> & { ready: string; next: string; change: string };
  };
}) {
  const ask = useNote({ email, words });
  const { chat } = words;
  const [step, setStep] = useState(0);
  const now = asks[step];

  const next = (event: FormEvent) => {
    event.preventDefault();
    if (!now) {
      ask.submit();
      return;
    }
    if (!ask.check(now)) {
      ask.focus(now);
      return;
    }
    const after = asks[step + 1];
    setStep(step + 1);
    if (after) ask.focus(after);
  };

  return (
    <section id="contact" aria-labelledby="ask-title" className={`scroll-mt-24 ${className ?? ''}`}>
      <Rise>
        <div className="relative [--moon:clamp(3.25rem,8vw,6.5rem)]">
          <span
            aria-hidden="true"
            className="absolute top-[calc(var(--moon)*-0.27)] right-[calc(var(--moon)*-0.27)] size-[calc(var(--moon)*1.64)] overflow-hidden rounded-full bg-(--primary)"
          />
          <div
            className={`${bite} grid gap-x-14 gap-y-12 rounded-[2rem] bg-(--ink) px-6 py-12 text-(--paper) sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] dark:bg-card`}
          >
            <div className="flex flex-col justify-between gap-8 max-sm:pe-14">
              <div>
                <h2
                  id="ask-title"
                  className="text-balance font-semibold text-4xl leading-[1.02] tracking-[-0.045em] sm:text-6xl"
                >
                  {words.ask}
                </h2>
                <p className="mt-5 max-w-sm text-pretty text-lg opacity-80">{words.askAbout}</p>
              </div>
              <Ways email={email} links={links} words={words} />
            </div>
            {ask.sent ? (
              <Sent ask={ask} words={words} className="justify-center lg:min-h-96" />
            ) : (
              <form
                ref={ask.form}
                noValidate
                onSubmit={next}
                aria-labelledby="ask-title"
                className="flex flex-col lg:min-h-[27rem] lg:pe-[calc(var(--moon)*0.9)]"
              >
                <ol aria-live="polite" className="flex flex-1 flex-col justify-end gap-2.5 pb-5">
                  {asks.slice(0, step + 1).map((name, index) => (
                    <li key={name} className="flex flex-col gap-2.5">
                      <span className={cn(bubble, 'self-start rounded-es-md bg-(--paper)/12')}>
                        {chat[name]}
                      </span>
                      {index < step ? (
                        <button
                          type="button"
                          data-part="plain"
                          onClick={() => {
                            setStep(index);
                            ask.focus(name);
                          }}
                          className={cn(
                            bubble,
                            'group flex cursor-pointer items-center gap-3 self-end rounded-ee-md bg-(--primary) text-start text-(--primary-foreground) [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2',
                          )}
                        >
                          {ask.note[name]}
                          <Pencil aria-hidden="true" className="size-4 shrink-0 opacity-70" />
                          <span className="sr-only">({chat.change})</span>
                        </button>
                      ) : null}
                    </li>
                  ))}
                  {now ? null : (
                    <li className={cn(bubble, 'self-start rounded-es-md bg-(--paper)/12')}>
                      {chat.ready.replace('{name}', ask.note.name.trim().split(' ')[0] ?? '')}
                    </li>
                  )}
                </ol>
                {now ? (
                  <div className="flex items-end gap-2 rounded-[1.75rem] border border-(--paper)/25 p-2 ps-5">
                    <Field
                      key={now}
                      ask={ask}
                      name={now}
                      rows={2}
                      className="min-w-0 flex-1 pt-1.5"
                      labelClassName="text-xs opacity-75"
                      inputClassName="border-b-0 py-1 text-lg focus-visible:outline-none"
                    />
                    <button
                      type="submit"
                      data-part="plain"
                      aria-label={chat.next}
                      className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-(--primary) text-(--primary-foreground) transition-transform duration-150 hover:scale-95 focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2 active:scale-90 motion-reduce:transition-none"
                    >
                      <ArrowUp aria-hidden="true" className="size-5" />
                    </button>
                  </div>
                ) : (
                  <Button type="submit" size="lg" className="self-start">
                    {words.write}
                  </Button>
                )}
              </form>
            )}
          </div>
        </div>
      </Rise>
    </section>
  );
}
