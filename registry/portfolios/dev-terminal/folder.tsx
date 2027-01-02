'use client';

import { ChevronDown, FileText, FolderOpen } from 'lucide-react';
import { type KeyboardEvent, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import type { DevTerminalContent } from './types';

const focus = 'focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2';

export function Folder({
  content,
  className,
}: {
  content: DevTerminalContent;
  className?: string;
}) {
  const { services, words } = content;
  const [at, setAt] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (event: KeyboardEvent) => {
    const last = services.length - 1;
    const next = {
      ArrowDown: at === last ? 0 : at + 1,
      ArrowRight: at === last ? 0 : at + 1,
      ArrowUp: at === 0 ? last : at - 1,
      ArrowLeft: at === 0 ? last : at - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setAt(next);
    tabs.current[next]?.focus();
  };
  return (
    <section aria-labelledby="services-title" className={className}>
      <h2
        id="services-title"
        className="max-w-3xl text-balance font-semibold text-4xl leading-[1.05] tracking-tight sm:text-5xl"
      >
        {words.services}
      </h2>
      <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
        {words.servicesAbout}
      </p>
      <div
        data-part="card"
        className="mt-10 grid overflow-hidden rounded-3xl border border-border bg-card text-card-foreground lg:mt-14 lg:min-h-[30rem] lg:grid-cols-[18rem_1fr]"
      >
        <div className="border-border p-3 max-lg:border-b sm:p-4 lg:border-e">
          <p className="flex items-center gap-2.5 px-3 py-2.5 font-mono text-sm">
            <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground" />
            <FolderOpen aria-hidden="true" className="size-4 text-primary" />
            {words.folder}
          </p>
          <div
            role="tablist"
            aria-label={words.services}
            aria-orientation="vertical"
            onKeyDown={keys}
            className="relative ps-5"
          >
            <span
              aria-hidden="true"
              style={{ transform: `translateY(${at * 100}%)` }}
              className="absolute inset-x-0 start-5 top-0 h-11 rounded-xl bg-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            />
            {services.map((item, index) => (
              <button
                key={item.file}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={index === at}
                aria-controls={`${id}-panel-${index}`}
                tabIndex={index === at ? 0 : -1}
                data-part="plain"
                onClick={() => setAt(index)}
                className={cn(
                  focus,
                  'relative flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 text-start font-mono text-sm transition-colors',
                  index === at ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <FileText aria-hidden="true" className="size-4" />
                {item.file}
              </button>
            ))}
          </div>
        </div>
        <div className="grid">
          {services.map((item, index) => (
            <div
              key={item.file}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              className={cn(
                'col-start-1 row-start-1 flex flex-col p-6 sm:p-10 lg:p-12',
                index === at ? 'visible' : 'invisible',
              )}
            >
              {[
                <h3 key="title" className="font-semibold text-3xl tracking-tight sm:text-4xl">
                  {item.title}
                </h3>,
                <p
                  key="text"
                  className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl"
                >
                  {item.text}
                </p>,
                <ul key="gets" className="mt-8 grid gap-3 border-border border-t pt-8">
                  {item.gets.map((get) => (
                    <li key={get} className="flex gap-4">
                      <span aria-hidden="true" className="font-mono text-primary">
                        +
                      </span>
                      {get}
                    </li>
                  ))}
                </ul>,
                <p key="tools" className="mt-auto pt-10 font-mono text-muted-foreground text-sm">
                  {item.tools.join(', ')}
                </p>,
              ].map((part, row) => (
                <div
                  key={part.key}
                  style={{ transitionDelay: index === at ? `${row * 55}ms` : undefined }}
                  className={cn(
                    'transition-[opacity,translate] ease-[cubic-bezier(0.16,1,0.3,1)] last:mt-auto motion-reduce:transition-none',
                    index === at ? 'duration-500' : 'translate-y-3 opacity-0 duration-0',
                  )}
                >
                  {part}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
