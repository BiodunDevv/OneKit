import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { BeforeAfterSlider } from '@/registry/ui/before-after-slider';
import { Endless } from '../shared/endless';
import { Opening, Peek } from '../shared/overview';
import { Rise } from '../shared/rise';
import { Contents } from './contents';
import { Cutout } from './cutout';
import { at, caseOf, focus, page } from './paths';
import { Sideways } from './sideways';
import type { CasebookCase, CasebookContent } from './types';

const heading =
  'max-w-4xl text-balance font-semibold text-3xl leading-[1.05] tracking-tight sm:text-6xl';

export interface CasePageProps {
  content: CasebookContent;
  item: CasebookCase;
  base: string;
  link: ElementType;
}

function Part({ id, name, children }: { id: string; name: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <Rise>
        <h2 id={`${id}-title`} className="font-semibold text-2xl tracking-tight sm:text-3xl">
          {name}
        </h2>
        <div className="mt-5 space-y-4">{children}</div>
      </Rise>
    </section>
  );
}

function Paragraphs({ texts }: { texts: string[] }) {
  return texts.map((text) => (
    <p key={text} className="max-w-prose text-pretty text-lg leading-relaxed sm:text-xl">
      {text}
    </p>
  ));
}

export function CasePage({ content, item, base, link: Link }: CasePageProps) {
  const { cases, words } = content;
  const { detail } = item;
  const index = cases.indexOf(item);
  const next = cases.length > 1 ? cases[(index + 1) % cases.length] : undefined;
  const parts = [
    { id: 'problem', name: words.problem },
    { id: 'tried', name: words.attempts },
    { id: 'removed', name: words.steps },
    { id: 'built', name: words.built },
    { id: 'result', name: words.result },
  ];

  return (
    <article>
      <header className={`${page} pt-12 sm:pt-16`}>
        <Link
          href={at(base, 'work')}
          className={`${focus} inline-flex min-h-9 items-center gap-2 text-muted-foreground text-sm transition-colors hover:text-foreground`}
        >
          <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
          {words.allCases}
        </Link>
        <h1 className="mt-8 max-w-5xl text-balance font-semibold text-4xl leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
          {item.title}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">{item.summary}</p>
        <dl className="mt-10 grid grid-cols-2 gap-y-6 border-border border-t pt-6 text-sm sm:grid-cols-4">
          {item.facts.map((fact) => (
            <div key={fact.label} className="pe-4">
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <Cutout
            className="aspect-[8/5] sm:aspect-[2/1] [&>*]:size-full [&>*]:object-cover"
            notch={
              <p className="flex h-9 items-end ps-2 font-medium text-sm tabular-nums">
                {item.client}, {item.year}
              </p>
            }
          >
            {item.cover}
          </Cutout>
        </div>
      </header>

      <Opening detail={detail} className={`${page} pt-24 pb-16 lg:pt-40 lg:pb-24`} />

      <div className={`${page} grid gap-12 py-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-24`}>
        <Contents label={words.contents} parts={parts} />
        <div className="min-w-0 space-y-16 lg:space-y-24">
          <Part id="problem" name={words.problem}>
            <Paragraphs texts={item.problem} />
          </Part>

          <Part id="tried" name={words.attempts}>
            <ol
              className={cn(
                'grid gap-x-6 gap-y-10 sm:grid-cols-2',
                item.attempts.length > 2 && 'xl:grid-cols-3',
              )}
            >
              {item.attempts.map((attempt) => (
                <li key={attempt.idea}>
                  {attempt.sketch ? (
                    <div
                      className={cn(
                        'mb-4 rounded-2xl border p-3',
                        attempt.kept ? 'border-primary bg-card' : 'border-dashed border-input',
                      )}
                    >
                      {attempt.sketch}
                    </div>
                  ) : null}
                  <p
                    className={cn(
                      'flex items-center gap-1.5 text-sm',
                      attempt.kept ? 'font-medium' : 'text-muted-foreground',
                    )}
                  >
                    {attempt.kept ? (
                      <Check aria-hidden="true" className="size-4" />
                    ) : (
                      <X aria-hidden="true" className="size-4" />
                    )}
                    {attempt.kept ? words.kept : words.dropped}
                  </p>
                  <h3 className="mt-1 font-semibold text-lg tracking-tight">{attempt.idea}</h3>
                  <p className="mt-1 text-pretty text-muted-foreground">{attempt.why}</p>
                </li>
              ))}
            </ol>
          </Part>

          <Part id="removed" name={words.steps}>
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2.5">
              {item.steps.map((step, at) => (
                <li key={step.text} className="flex items-center gap-1.5">
                  {at > 0 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground rtl:rotate-180"
                    />
                  ) : null}
                  {step.removed ? (
                    <del className="rounded-xl border border-dashed border-input px-4 py-2 text-muted-foreground text-sm">
                      <span className="sr-only">{words.removed}: </span>
                      {step.text}
                    </del>
                  ) : (
                    <span
                      data-part="action"
                      className="rounded-xl bg-primary px-4 py-2 font-medium text-primary-foreground text-sm"
                    >
                      {step.text}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Part>

          <Part id="built" name={words.built}>
            <Paragraphs texts={item.built} />
            {item.change ? (
              <figure className="pt-4">
                <div data-part="picture" className="rounded-3xl">
                  <BeforeAfterSlider
                    className="aspect-[8/5] w-full overflow-hidden rounded-3xl"
                    before={item.change.before}
                    after={item.change.after}
                    labels={{ before: words.before, after: words.after }}
                  />
                </div>
                <figcaption className="mt-3 text-muted-foreground text-sm">
                  {item.change.caption}
                </figcaption>
              </figure>
            ) : null}
          </Part>

          <Part id="result" name={words.result}>
            <Paragraphs texts={item.result} />
            {item.link ? (
              <a
                href={item.link.href}
                target="_blank"
                rel="noreferrer"
                className={`${focus} inline-flex min-h-9 items-center gap-1.5 font-medium underline underline-offset-4`}
              >
                {item.link.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            ) : null}
          </Part>
        </div>
      </div>

      <section aria-labelledby="desk-title" className="pt-12 lg:pt-20">
        <div className={page}>
          <h2 id="desk-title" className={heading}>
            {detail.desk.title}
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            {detail.desk.text}
          </p>
        </div>
        <Sideways desk={detail.desk} />
      </section>

      <section aria-labelledby="phones-title" className="pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className={`${page} pb-12`}>
          <h2 id="phones-title" className={heading}>
            {detail.phones.title}
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            {detail.phones.text}
          </p>
        </div>
        <Endless
          shape="columns"
          views={detail.phones.views}
          label={detail.phones.title}
          words={words}
          className="[--tilt:-9deg]"
        />
      </section>

      {next ? (
        <nav aria-label={words.nextCase} className="border-border border-t">
          <Link
            href={caseOf(base, next.slug)}
            className={`group ${page} flex items-center justify-between gap-6 py-12 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:py-16`}
          >
            <span>
              <span className="text-muted-foreground text-sm">{words.nextCase}</span>
              <span className="mt-1 block text-balance font-semibold text-2xl tracking-tight sm:text-4xl">
                {next.title}
              </span>
            </span>
            <span
              data-part="action"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </span>
          </Link>
          <div className={`${page} pb-16 sm:pb-24`}>
            <Peek className="mt-0">{next.cover}</Peek>
          </div>
        </nav>
      ) : null}
    </article>
  );
}
