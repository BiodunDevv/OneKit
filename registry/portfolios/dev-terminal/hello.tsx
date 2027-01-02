'use client';

import { CornerDownLeft } from 'lucide-react';
import { Field, type NoteField, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';
import { page } from './paths';
import type { DevTerminalContent } from './types';

const cut =
  '[clip-path:polygon(0_0,calc(50%-9rem)_0,calc(50%-7.5rem)_1.5rem,calc(50%+7.5rem)_1.5rem,calc(50%+9rem)_0,100%_0,100%_calc(100%-2.25rem),calc(100%-2.25rem)_100%,2.25rem_100%,0_calc(100%-2.25rem))]';
const key = 'font-mono text-base opacity-70 sm:w-28 sm:shrink-0 sm:pt-2.5';

export function Hello({ content }: { content: DevTerminalContent }) {
  const { email, links, words } = content;
  const ask = useNote({ email, words });
  const { note } = ask;
  const line = (name: NoteField) => (
    <Field
      ask={ask}
      name={name}
      rows={3}
      className="grid gap-x-4 border-(--paper)/12 border-t py-3 sm:grid-cols-[7rem_minmax(0,1fr)] [&>p]:sm:col-start-2"
      labelClassName={key}
      inputClassName="border-b-0 font-mono text-lg caret-(--primary) sm:text-xl focus-visible:outline-offset-0"
    />
  );
  return (
    <section
      id="contact"
      aria-labelledby="ask-title"
      className={`${page} mt-24 scroll-mt-16 pb-20 lg:mt-32 lg:pb-28`}
    >
      <Rise>
        <div className="relative">
          <p
            aria-hidden="true"
            className="absolute inset-x-0 top-0 text-center font-mono text-muted-foreground text-xs leading-5"
          >
            write {content.name.split(' ')[0]?.toLowerCase()}
          </p>
          <div
            className={`${cut} grid bg-(--ink) text-(--paper) lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] dark:bg-card`}
          >
            <div className="p-6 pt-14 sm:p-12 sm:pt-16">
              <h2
                id="ask-title"
                className="text-balance font-semibold text-3xl tracking-tight sm:text-5xl"
              >
                {words.ask}
              </h2>
              <p className="mt-3 mb-8 max-w-md text-pretty text-lg opacity-80">{words.askAbout}</p>
              {ask.sent ? (
                <Sent ask={ask} words={words} />
              ) : (
                <form ref={ask.form} noValidate onSubmit={ask.submit} aria-labelledby="ask-title">
                  {line('name')}
                  {line('email')}
                  {line('message')}
                  <button
                    type="submit"
                    data-part="plain"
                    className="mt-4 flex min-h-14 cursor-pointer items-center gap-4 bg-(--primary) ps-6 pe-7 font-mono text-(--primary-foreground) text-lg transition-[opacity] duration-150 [clip-path:polygon(0.9rem_0,100%_0,100%_calc(100%-0.9rem),calc(100%-0.9rem)_100%,0_100%,0_0.9rem)] hover:opacity-90 focus-visible:outline-3 focus-visible:outline-current focus-visible:-outline-offset-6"
                  >
                    {words.write}
                    <CornerDownLeft aria-hidden="true" className="size-5" />
                  </button>
                </form>
              )}
            </div>
            <div className="flex min-w-0 flex-col justify-between gap-10 bg-(--paper)/6 p-6 pb-12 sm:p-12 lg:pt-16">
              <pre
                aria-hidden="true"
                className="min-h-52 whitespace-pre-wrap break-words font-mono text-base leading-loose opacity-90"
              >
                {`to       ${email}\nfrom     ${note.name || '…'}\nreply    ${note.email || '…'}\nsubject  ${words.subject}\n\n${note.message}`}
                <span className="ms-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-(--primary) motion-safe:animate-pulse" />
              </pre>
              <Ways email={email} links={links} words={words} />
            </div>
          </div>
        </div>
      </Rise>
    </section>
  );
}
