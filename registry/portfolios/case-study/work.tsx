import { ArrowRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Rise } from '../shared/rise';
import { Cutout } from './cutout';
import { caseOf, focus, page } from './paths';
import type { CaseStudyContent } from './types';

export interface WorkProps {
  content: CaseStudyContent;
  base: string;
  link: ElementType;
}

export function Work({ content, base, link: Link }: WorkProps) {
  const { cases, words } = content;
  return (
    <div className={`${page} pb-24 lg:pb-32`}>
      <header className="grid items-end gap-x-16 gap-y-6 pt-16 sm:pt-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <h1 className="text-balance font-semibold text-4xl leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
          {words.cases}
        </h1>
        <p className="max-w-lg text-pretty text-lg text-muted-foreground sm:text-xl">
          {words.casesAbout}
        </p>
      </header>
      <ol className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-16">
        {cases.map((item) => {
          const removed = item.steps.filter((step) => step.removed).length;
          return (
            <li key={item.slug}>
              <Rise className="group relative">
                <Cutout
                  className="aspect-[8/5] [&>*]:size-full [&>*]:object-cover [&>*]:transition-[scale] [&>*]:duration-500 motion-reduce:[&>*]:transition-none motion-safe:group-hover:[&>*]:scale-[1.03]"
                  notch={
                    <span
                      aria-hidden="true"
                      data-part="action"
                      className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground"
                    >
                      <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none rtl:rotate-180" />
                    </span>
                  }
                >
                  {item.cover}
                </Cutout>
                <h2 className="mt-6 font-semibold text-2xl tracking-tight sm:text-3xl">
                  <Link
                    href={caseOf(base, item.slug)}
                    className={`${focus} after:absolute after:inset-0 after:rounded-3xl`}
                  >
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-prose text-pretty text-lg text-muted-foreground">
                  {item.summary}
                </p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <span className="font-medium">{item.client}</span>
                  <span className="text-muted-foreground tabular-nums">{item.year}</span>
                  {removed ? (
                    <span className="text-muted-foreground">
                      {(removed === 1 ? words.stepGone : words.stepsGone).replace(
                        '{count}',
                        String(removed),
                      )}
                    </span>
                  ) : null}
                </p>
              </Rise>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
