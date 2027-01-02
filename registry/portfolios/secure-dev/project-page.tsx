import { ArrowRight, Check } from 'lucide-react';
import { itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { bigCut, CutCard, Ruled } from './cut';
import { type PageProps, page, serif, title } from './header';
import { Made } from './made';
import { RiskTag } from './report';
import { Scan } from './scan';
import { Shown } from './shown';
import type { SecureDevProject } from './types';
import { Week } from './week';

export function ProjectPage({
  content,
  base,
  link: Link,
  item,
}: PageProps & { item: SecureDevProject }) {
  const { projects, words } = content;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article className={page}>
      <header className="grid items-end gap-x-16 gap-y-10 pt-14 pb-14 sm:pt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pb-24">
        <div>
          <h1
            className={`${enter} font-bold text-6xl leading-[0.95] tracking-[-0.055em] sm:text-8xl`}
          >
            {item.name}
          </h1>
          <p
            className={`${enter} ${serif} mt-6 max-w-lg text-balance text-2xl leading-snug delay-100 sm:text-3xl`}
          >
            {item.line}
          </p>
          <Ruled className="mt-12">
            <dl className="grid sm:grid-cols-[1.4fr_0.7fr_1.2fr]">
              {[
                [words.who, item.who],
                [words.year, item.year],
                [words.kind, item.kind],
              ].map(([name, value]) => (
                <div
                  key={name}
                  className="border-border p-4 not-last:border-b sm:not-last:border-e sm:not-last:border-b-0"
                >
                  <dt className="text-muted-foreground text-sm">{name}</dt>
                  <dd className="mt-0.5 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Ruled>
        </div>
        <Scan name={item.scene} className={`${bigCut} aspect-[5/6] max-lg:aspect-square`} />
      </header>

      <section
        aria-labelledby="brief-title"
        className="grid gap-x-16 gap-y-6 border-border border-t py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-24"
      >
        <h2 id="brief-title" className="text-lg text-muted-foreground">
          {words.brief}
        </h2>
        <div
          className={`${serif} grid gap-6 text-pretty text-2xl leading-[1.35] tracking-[-0.015em] sm:text-3xl`}
        >
          {item.brief.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      {item.shown ? <Shown shown={item.shown} /> : null}

      <section
        aria-labelledby="week-title"
        className="grid gap-x-16 gap-y-12 border-border border-t py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-24"
      >
        <h2 id="week-title" className={`${title} lg:sticky lg:top-28 lg:self-start`}>
          {words.week}
        </h2>
        <Week days={item.days} />
      </section>

      <section aria-labelledby="found-title" className="border-border border-t py-16 lg:py-24">
        <h2 id="found-title" className={title}>
          {words.found}
        </h2>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {item.found.map((found, index) => (
            <li key={found.id} className={item.found.length === 1 ? 'lg:col-span-2' : undefined}>
              <Rise delay={index * 90} className="h-full">
                <CutCard strong={found.risk === 'high'} className="flex flex-col gap-7 p-6 sm:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <h3 className="max-w-sm text-balance font-semibold text-2xl tracking-tight">
                      {found.title}
                    </h3>
                    <RiskTag risk={found.risk} words={words} />
                  </div>
                  <dl className="grid gap-5">
                    <div>
                      <dt className="text-muted-foreground text-sm">{words.means}</dt>
                      <dd className="mt-1 max-w-prose text-pretty text-lg">{found.means}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground text-sm">{words.fix}</dt>
                      <dd className="mt-1 max-w-prose text-pretty text-lg">{found.fix}</dd>
                    </div>
                  </dl>
                  <p className="mt-auto flex items-center gap-2 border-border border-t pt-5 font-medium">
                    <Check aria-hidden="true" className="size-4 text-primary" />
                    {found.closed}
                  </p>
                </CutCard>
              </Rise>
            </li>
          ))}
        </ul>
      </section>

      {item.made ? <Made made={item.made} words={words} /> : null}

      <section aria-labelledby="since-title" className="border-border border-t py-16 lg:py-28">
        <h2 id="since-title" className="text-lg text-muted-foreground">
          {words.since}
        </h2>
        <p
          className={`${serif} mt-5 max-w-4xl text-balance text-3xl leading-[1.2] tracking-[-0.025em] sm:text-5xl`}
        >
          {item.after}
        </p>
      </section>

      {next && next !== item ? (
        <nav aria-label={words.next} className="pb-24 lg:pb-32">
          <Link
            href={itemOf(base, 'work', next.slug)}
            className={`${bigCut} group flex items-center justify-between gap-8 bg-foreground p-8 text-background focus-visible:outline-2 focus-visible:outline-background focus-visible:-outline-offset-8 sm:p-14`}
          >
            <span>
              <span className="block opacity-70">{words.next}</span>
              <span className="mt-2 block font-bold text-4xl tracking-[-0.045em] sm:text-7xl">
                {next.name}
              </span>
              <span className={`${serif} mt-3 block max-w-md text-xl`}>{next.line}</span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 motion-reduce:transition-none rtl:rotate-180"
            />
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
