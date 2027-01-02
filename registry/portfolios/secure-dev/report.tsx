'use client';

import { Check } from 'lucide-react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { serif } from './header';
import type { Risk, SecureDevContent } from './types';

export function RiskTag({ risk, words }: { risk: Risk; words: SecureDevContent['words'] }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-medium text-xs',
        risk === 'high' ? 'border-primary bg-primary text-primary-foreground' : 'border-input',
      )}
    >
      <span aria-hidden="true" className="flex items-end gap-px">
        {[1, 2, 3].map((bar) => (
          <span
            key={bar}
            style={{ height: bar * 3 + 1 }}
            className={cn(
              'w-[3px] bg-current',
              bar > { low: 1, middle: 2, high: 3 }[risk] && 'opacity-25',
            )}
          />
        ))}
      </span>
      {words.risks[risk]}
    </span>
  );
}

export function Report({ content }: { content: SecureDevContent }) {
  const { report, words } = content;
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.15 });
  const shown = report.found[at];
  return (
    <div
      ref={box}
      data-part="panel"
      className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xl shadow-foreground/15"
    >
      <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-border border-b px-4">
        {[0, 1, 2].map((light) => (
          <span key={light} className="size-2.5 rounded-full bg-foreground/15" />
        ))}
      </div>
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="border-border p-5 max-md:border-b sm:p-8 md:border-e">
          <h2 className={`${serif} text-2xl tracking-tight sm:text-3xl`}>{report.title}</h2>
          <p className="mt-1.5 text-muted-foreground">{report.about}</p>
          <div
            role="img"
            aria-label={words.doorsLabel
              .replace('{count}', String(report.doors))
              .replace('{open}', String(report.open.length))}
            className="mt-7 grid grid-cols-[repeat(16,1fr)] gap-1 sm:gap-1.5"
          >
            {Array.from({ length: report.doors }, (_, door) => {
              const open = report.open.indexOf(door);
              return (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: the squares never change places
                  key={door}
                  style={{ transitionDelay: seen ? `${door * 9}ms` : '0ms' }}
                  className={cn(
                    'aspect-square transition-[background-color,opacity] duration-300 motion-reduce:transition-none',
                    open < 0 ? 'bg-foreground/12' : 'bg-primary',
                    open === at && 'outline-2 outline-primary outline-offset-2',
                    !seen && 'opacity-0 motion-reduce:opacity-100',
                  )}
                />
              );
            })}
          </div>
          <p className="mt-3 text-muted-foreground text-sm">{words.doors}</p>
        </div>
        <div className="flex flex-col">
          <ul aria-label={words.found}>
            {report.found.map((item, index) => (
              <li key={item.id} className="border-border border-b">
                <button
                  type="button"
                  data-part="plain"
                  aria-pressed={index === at}
                  onClick={() => setAt(index)}
                  className={cn(
                    'flex min-h-15 w-full items-center justify-between gap-4 px-5 py-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:px-8',
                    index === at ? 'bg-muted font-semibold' : 'hover:bg-muted/50',
                  )}
                >
                  {item.title}
                  <RiskTag risk={item.risk} words={words} />
                </button>
              </li>
            ))}
          </ul>
          {shown ? (
            <div
              key={shown.id}
              aria-live="polite"
              className="grid min-h-60 content-start gap-5 px-5 py-6 sm:px-8"
            >
              {[
                [words.means, shown.means],
                [words.fix, shown.fix],
              ].map(([name, text], line) => (
                <div
                  key={name}
                  style={{ transitionDelay: `${line * 70}ms` }}
                  className="transition-[opacity,translate] duration-400 ease-out motion-safe:starting:translate-x-4 motion-safe:starting:opacity-0"
                >
                  <p className="text-muted-foreground text-sm">{name}</p>
                  <p className="mt-0.5 text-pretty">{text}</p>
                </div>
              ))}
              <p className="flex items-center gap-2 font-medium text-sm">
                <Check aria-hidden="true" className="size-4 text-primary" />
                {shown.closed}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
