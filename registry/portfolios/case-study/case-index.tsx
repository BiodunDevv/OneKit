'use client';

import { ArrowRight } from 'lucide-react';
import { type ElementType, useState } from 'react';
import { cn } from '@/lib/utils';
import { Cutout } from './cutout';
import { caseOf, focus } from './paths';
import type { CaseStudyContent } from './types';

export interface CaseIndexProps {
  content: CaseStudyContent;
  base: string;
  link: ElementType;
}

const arrow =
  'grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 motion-reduce:transition-none';

export function CaseIndex({ content, base, link: Link }: CaseIndexProps) {
  const { cases, words } = content;
  const [shown, setShown] = useState(0);
  const now = cases[shown] ?? cases[0];
  if (!now) return null;

  return (
    <>
      <div className="hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-12 lg:grid">
        <ol className="border-border border-t">
          {cases.map((item, index) => (
            <li key={item.slug} className="border-border border-b">
              <Link
                href={caseOf(base, item.slug)}
                onMouseEnter={() => setShown(index)}
                onFocus={() => setShown(index)}
                className={cn(
                  focus,
                  'grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-2 py-5 transition-colors',
                  index === shown ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                <span aria-hidden="true" className="text-sm tabular-nums">
                  {index + 1}
                </span>
                <span className="font-semibold text-xl tracking-tight">{item.title}</span>
                <span className="text-sm tabular-nums">{item.year}</span>
                <span className="col-start-2 mt-1 text-sm">{item.client}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="sticky top-24">
          <Cutout
            className="relative aspect-[8/5]"
            notch={
              <Link
                href={caseOf(base, now.slug)}
                tabIndex={-1}
                aria-hidden="true"
                data-part="action"
                className={cn(arrow, 'hover:scale-95')}
              >
                <ArrowRight className="size-5 rtl:rotate-180" />
              </Link>
            }
          >
            {cases.map((item, index) => (
              <div
                key={item.slug}
                aria-hidden={index !== shown}
                className={cn(
                  'absolute inset-0 transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none [&>*]:size-full [&>*]:object-cover',
                  index === shown ? 'scale-100 opacity-100' : 'scale-[1.05] opacity-0',
                )}
              >
                {item.cover}
              </div>
            ))}
          </Cutout>
          <p className="mt-4 max-w-prose text-pretty text-muted-foreground">{now.summary}</p>
        </div>
      </div>

      <ol className="grid gap-12 sm:grid-cols-2 sm:gap-x-6 lg:hidden">
        {cases.map((item) => (
          <li key={item.slug} className="group relative">
            <Cutout
              className="aspect-[8/5] [&>*]:size-full [&>*]:object-cover [&>*]:transition-[scale] [&>*]:duration-500 motion-reduce:[&>*]:transition-none motion-safe:group-hover:[&>*]:scale-[1.03]"
              notch={
                <span
                  aria-hidden="true"
                  data-part="action"
                  className={cn(arrow, 'size-11 group-hover:scale-95')}
                >
                  <ArrowRight className="size-5 rtl:rotate-180" />
                </span>
              }
            >
              {item.cover}
            </Cutout>
            <h3 className="mt-4 font-semibold text-xl tracking-tight">
              <Link
                href={caseOf(base, item.slug)}
                aria-label={`${words.open}: ${item.title}`}
                className={cn(focus, 'after:absolute after:inset-0 after:rounded-3xl')}
              >
                {item.title}
              </Link>
            </h3>
            <p className="mt-1 text-muted-foreground text-sm">
              {item.client}, {item.year}
            </p>
            <p className="mt-2 text-pretty text-muted-foreground">{item.summary}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
