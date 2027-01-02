'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Ruled } from './cut';
import { Two, title } from './header';
import type { SecureDevContent } from './types';

function Answer({ text, open }: { text: string; open: boolean }) {
  return (
    <>
      {text.split(' ').map((word, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the words never change places
        <span key={index}>
          <span className="relative inline-block">
            {word}
            <span
              aria-hidden="true"
              style={{ transitionDelay: `${open ? index * 22 : 0}ms` }}
              className={cn(
                'absolute -inset-x-[0.16em] inset-y-[0.12em] origin-right bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none',
                open && 'scale-x-0',
              )}
            />
          </span>{' '}
        </span>
      ))}
    </>
  );
}

export function Secrets({ content }: { content: SecureDevContent }) {
  const { questions, words } = content;
  const [open, setOpen] = useState<string[]>([questions[0]?.id ?? '']);
  const id = useId();
  return (
    <Ruled className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="p-6 sm:p-10">
        <h2 id="questions-title" className={title}>
          <Two text={words.questions} />
        </h2>
        <p className="mt-4 max-w-xs text-muted-foreground">{words.questionsAbout}</p>
      </div>
      <ul className="border-border max-lg:border-t lg:border-s">
        {questions.map((item) => {
          const shown = open.includes(item.id);
          const Icon = shown ? EyeOff : Eye;
          return (
            <li key={item.id} className="border-border not-last:border-b">
              <h3>
                <button
                  type="button"
                  data-part="plain"
                  aria-expanded={shown}
                  aria-controls={`${id}${item.id}`}
                  onClick={() =>
                    setOpen(shown ? open.filter((each) => each !== item.id) : [...open, item.id])
                  }
                  className="group flex w-full items-center justify-between gap-6 px-6 pt-6 pb-2 text-start font-semibold text-lg tracking-tight focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:px-10"
                >
                  {item.question}
                  <Icon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                  />
                </button>
              </h3>
              <p
                id={`${id}${item.id}`}
                aria-hidden={!shown}
                className={cn(
                  'max-w-prose select-none text-pretty px-6 pb-7 leading-relaxed sm:px-10',
                  shown && 'select-text',
                )}
              >
                <Answer text={item.answer} open={shown} />
              </p>
            </li>
          );
        })}
      </ul>
    </Ruled>
  );
}
