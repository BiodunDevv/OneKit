'use client';

import { Search } from 'lucide-react';
import { type ComponentPropsWithRef, type ReactNode, useId, useState } from 'react';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { BouncyAccordion } from '@/registry/ui/bouncy-accordion';
import { Button } from '@/registry/ui/button';
import { Input } from '@/registry/ui/input';
import { type FaqQuestion, faqQuestions } from './faq.data';

export type { FaqQuestion } from './faq.data';

export const faqMessages = {
  title: 'Questions and answers',
  text: 'Find a quick answer, or ask us.',
  search: 'Search questions',
  topics: 'Topics',
  all: 'All',
  found: '{count} questions',
  foundOne: '1 question',
  none: 'Nothing matches “{words}”.',
  clear: 'Show every question',
};

export type FaqMessages = typeof faqMessages;

export interface FaqProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  questions?: FaqQuestion[];
  searchable?: boolean;
  defaultOpen?: string | null;
  action?: ReactNode;
  labels?: Partial<FaqMessages>;
}

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

export function Faq({
  questions = faqQuestions,
  searchable = true,
  defaultOpen = null,
  action,
  labels,
  className,
  ...props
}: FaqProps) {
  const say = useMessages('faq', faqMessages, labels);
  const id = useId();
  const [words, setWords] = useState('');
  const [topic, setTopic] = useState('');
  const [open, setOpen] = useState(defaultOpen);

  const topics = [...new Set(questions.flatMap((one) => one.topic ?? []))];
  const wanted = plain(words).split(/\s+/).filter(Boolean);
  const shown = questions.filter(
    (one) =>
      (!topic || one.topic === topic) &&
      wanted.every((word) => plain(`${one.question} ${one.answer}`).includes(word)),
  );

  return (
    <section
      aria-labelledby={`${id}-title`}
      data-slot="faq"
      className={cn('@container w-full', className)}
      {...props}
    >
      <div className="grid items-start gap-8 @3xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] @3xl:gap-12">
        <div className="@3xl:sticky @3xl:top-4">
          <h2
            id={`${id}-title`}
            className="text-balance font-semibold text-3xl leading-tight tracking-tight"
          >
            {say('title')}
          </h2>
          <p className="mt-2 text-pretty text-muted-foreground text-sm">{say('text')}</p>
          {action ? <div className="mt-5">{action}</div> : null}
        </div>

        <div className="min-w-0">
          {searchable ? (
            <Input
              type="search"
              aria-label={say('search')}
              placeholder={say('search')}
              leftIcon={<Search aria-hidden="true" />}
              value={words}
              onChange={setWords}
              className="mb-3"
            />
          ) : null}
          {topics.length > 1 ? (
            <fieldset className="mb-5 flex flex-wrap gap-1.5">
              <legend className="sr-only">{say('topics')}</legend>
              {['', ...topics].map((one) => (
                <button
                  key={one}
                  type="button"
                  aria-pressed={topic === one}
                  onClick={() => setTopic(one)}
                  className="min-h-9 rounded-full border bg-card px-4 text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                >
                  {one || say('all')}
                </button>
              ))}
            </fieldset>
          ) : null}
          <p role="status" className="sr-only">
            {words || topic
              ? shown.length === 1
                ? say('foundOne')
                : say('found', { count: shown.length })
              : ''}
          </p>
          {shown.length ? (
            <BouncyAccordion
              value={open}
              onValueChange={setOpen}
              items={shown.map((one) => ({
                id: one.id,
                title: one.question,
                description: one.answer,
              }))}
              classNames={{
                trigger: 'py-3',
                title: 'overflow-visible whitespace-normal text-pretty',
                description: 'max-w-prose text-pretty',
              }}
            />
          ) : (
            <div className="rounded-3xl border border-dashed px-5 py-10 text-center">
              <p className="text-sm [overflow-wrap:anywhere]">{say('none', { words })}</p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setWords('');
                  setTopic('');
                }}
              >
                {say('clear')}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
