import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { CopyButton } from '@/registry/ui/copy-button';
import { Arrive, Opening } from '../shared/arrive';
import { hostOf } from '../shared/elsewhere';
import { Rise } from '../shared/rise';
import { nextPicture } from '../shared/turned';
import { focus, page, projectOf } from './paths';
import { Picker } from './picker';
import { Tour } from './tour';
import type { DevTerminalContent, DevTerminalProject } from './types';

const heading = 'text-balance font-semibold text-3xl leading-tight tracking-tight';
const row = 'grid gap-x-12 gap-y-8 pt-20 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:pt-28';

const large =
  'max-w-4xl text-balance font-semibold text-3xl leading-[1.08] tracking-tight sm:text-5xl';

export interface ProjectPageProps {
  content: DevTerminalContent;
  item: DevTerminalProject;
  base: string;
  link: ElementType;
}

export function ProjectPage({ content, item, base, link: Link }: ProjectPageProps) {
  const { projects, words } = content;
  const { detail } = item;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article className={page}>
      <header className="grid items-end gap-x-12 gap-y-6 pt-14 pb-10 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <h1 className="font-medium font-mono text-5xl tracking-tight sm:text-7xl">{item.slug}</h1>
        <div>
          <p className="text-pretty text-lg leading-relaxed">{item.about}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
            <dl className="flex gap-x-8">
              {(
                [
                  [words.facts.language, item.language],
                  [words.facts.year, item.year],
                ] as const
              ).map(([name, value]) => (
                <div key={name}>
                  <dt className="text-muted-foreground text-sm">{name}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            {item.source ? (
              <Button asChild variant="outline" className="sm:ms-auto">
                <a href={item.source.href} target="_blank" rel="noreferrer">
                  {item.source.label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">
                    ({words.opens.replace('{site}', hostOf(item.source.href))})
                  </span>
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </header>

      <div
        id="demo"
        data-part="panel"
        className="flex min-h-96 scroll-mt-20 items-center rounded-3xl border border-border bg-card p-5 text-card-foreground sm:p-10"
      >
        {item.demo ?? item.picture}
      </div>

      <Opening detail={detail} className="py-24 lg:py-36" />

      <section aria-labelledby="desk-title">
        <h2 id="desk-title" className={large}>
          {detail.desk.title}
        </h2>
        <p className="mt-5 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
          {detail.desk.text}
        </p>
        <Tour desk={detail.desk} />
      </section>

      <section aria-labelledby="why-title">
        <Rise className={row}>
          <h2 id="why-title" className={heading}>
            {words.why}
          </h2>
          <div className="grid max-w-2xl gap-5 text-pretty text-lg leading-relaxed">
            {item.why.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Rise>
      </section>

      {item.code ? (
        <section aria-labelledby="code-title">
          <Rise className={row}>
            <div>
              <h2 id="code-title" className={heading}>
                {words.code}
              </h2>
              <p className="mt-3 text-pretty text-muted-foreground">{item.code.about}</p>
            </div>
            <div
              data-part="panel"
              className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground"
            >
              <div className="flex items-center justify-between border-border border-b py-1.5 ps-5 pe-1.5">
                <p className="font-mono text-muted-foreground text-sm">{item.code.file}</p>
                <CopyButton value={item.code.text} />
              </div>
              <pre
                // biome-ignore lint/a11y/noNoninteractiveTabindex: the code scrolls sideways
                tabIndex={0}
                className="overflow-x-auto p-5 font-mono text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <code>{item.code.text}</code>
              </pre>
            </div>
          </Rise>
        </section>
      ) : null}

      <section aria-labelledby="choices-title">
        <Rise className={row}>
          <h2 id="choices-title" className={heading}>
            {words.choices}
          </h2>
          <ul className="border-border border-t">
            {item.choices.map((choice) => (
              <li
                key={choice.chose}
                className="grid gap-x-10 gap-y-2 border-border border-b py-6 sm:grid-cols-2"
              >
                <p className="font-semibold text-xl tracking-tight">
                  {choice.chose}{' '}
                  <span className="block font-normal text-base text-muted-foreground tracking-normal">
                    {words.over.replace('{over}', choice.over.toLowerCase())}
                  </span>
                </p>
                <p className="text-pretty text-lg">{choice.because}</p>
              </li>
            ))}
          </ul>
        </Rise>
      </section>

      <section aria-labelledby="phones-title" className="pt-28 lg:pt-40">
        <h2 id="phones-title" className={large}>
          {detail.phones.title}
        </h2>
        <p className="mt-5 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
          {detail.phones.text}
        </p>
        <Picker
          views={detail.phones.views}
          label={detail.phones.title}
          names={detail.phones.names ?? []}
          name={item.slug}
          className="mt-12"
        />
      </section>

      <section aria-labelledby="limits-title">
        <Rise className={row}>
          <h2 id="limits-title" className={heading}>
            {words.limits}
          </h2>
          <ul className="grid max-w-2xl list-disc gap-3 ps-5 text-pretty text-lg marker:text-muted-foreground">
            {item.limits.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </Rise>
      </section>

      {next && next !== item ? (
        <nav aria-label={words.next} className="mt-24 border-border border-t lg:mt-32">
          <Link
            href={projectOf(base, next.slug)}
            className={`${focus} group flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-14 lg:py-20`}
          >
            <span>
              <span className="block text-muted-foreground">{words.next}</span>
              <span className="mt-2 block font-medium font-mono text-4xl tracking-tight sm:text-6xl">
                {next.slug}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-8 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none rtl:rotate-180"
            />
          </Link>
          <Arrive way="lines" className={`${nextPicture} mt-0! mb-20`}>
            {next.picture}
          </Arrive>
        </nav>
      ) : null}
    </article>
  );
}
