import { ArrowRight } from 'lucide-react';
import { Arrive, Notes, Opening } from '../shared/arrive';
import { focus, itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { nextPicture } from '../shared/turned';
import { Code } from './code';
import { Grow } from './grow';
import { type PageProps, page } from './header';
import { Route } from './route';
import type { FullStackProject } from './types';

const heading = 'text-balance font-medium text-3xl leading-[1.08] tracking-[-0.035em] sm:text-4xl';

export function ProjectPage({
  content,
  item,
  base,
  link: Link,
}: PageProps & { item: FullStackProject }) {
  const { projects, words } = content;
  const { detail } = item;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article>
      <header className={`${page} ${enter} pt-12 pb-10 sm:pt-20 lg:pb-14`}>
        <h1 className="font-medium text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.9] tracking-[-0.06em]">
          {item.name}
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl">{item.about}</p>
          <dl className="flex gap-x-10">
            {[
              [words.who, item.who],
              [words.year, item.year],
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="text-muted-foreground text-sm">{name}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <Arrive way="wipe" className="aspect-[6/5] sm:aspect-auto sm:h-[86svh]">
        {item.picture}
      </Arrive>

      <Opening detail={detail} className={`${page} py-24 lg:py-40`} />

      <section aria-labelledby="built-title" className="border-border border-t">
        <div className={`${page} grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28`}>
          <h2 id="built-title" className={heading}>
            {words.built}
          </h2>
          <ul className="border-border border-t">
            {item.built.map((part) => (
              <li
                key={part.text}
                className="grid gap-x-8 gap-y-1 border-border border-b py-6 sm:grid-cols-[8rem_1fr]"
              >
                <span className="text-muted-foreground sm:pt-0.5">{words.layers[part.layer]}</span>
                <span className="text-pretty text-xl tracking-[-0.015em]">{part.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="desk-title" className="border-border border-t">
        <div className={`${page} pt-20 lg:pt-28`}>
          <h2 id="desk-title" className={`${heading} max-w-3xl`}>
            {detail.desk.title}
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
            {detail.desk.text}
          </p>
        </div>
        <div className="py-10 motion-safe:py-0">
          <Grow>{detail.desk.view}</Grow>
        </div>
        <Notes detail={detail} className={`${page} pt-6 pb-20 lg:pb-32`} />
      </section>

      <div className="border-border border-t">
        <div className={`${page} py-20 lg:py-28`}>
          {item.story.map((part) => (
            <section key={part.title} className="not-first:pt-16 lg:not-first:pt-24">
              <Rise className="grid gap-x-16 gap-y-5 lg:grid-cols-[1fr_1.6fr]">
                <h2 className={`${heading} self-start lg:sticky lg:top-28`}>{part.title}</h2>
                <div className="grid max-w-2xl gap-5 text-pretty text-lg leading-relaxed">
                  {part.text.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </Rise>
            </section>
          ))}
        </div>
      </div>

      <section
        aria-labelledby="phones-title"
        className="overflow-x-clip bg-muted/60 pt-20 lg:pt-28"
      >
        <div className={page}>
          <h2 id="phones-title" className={`${heading} max-w-3xl`}>
            {detail.phones.title}
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
            {detail.phones.text}
          </p>
        </div>
        <Route views={detail.phones.views} label={detail.phones.title} words={words} />
      </section>

      <section aria-labelledby="code-title" className="border-border border-t">
        <div
          className={`${page} grid items-center gap-x-16 gap-y-8 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28`}
        >
          <div>
            <h2 id="code-title" className={heading}>
              {item.code.title}
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{item.code.text}</p>
          </div>
          <div
            data-part="panel"
            className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card text-card-foreground"
          >
            <Code file={item.code.file} lines={item.code.lines} />
          </div>
        </div>
      </section>

      <section aria-labelledby="after-title" className="border-border border-t">
        <div className={`${page} grid gap-x-16 gap-y-5 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28`}>
          <h2 id="after-title" className="text-lg text-muted-foreground">
            {words.after}
          </h2>
          <p className={heading}>{item.after}</p>
        </div>
      </section>

      {next && next !== item ? (
        <nav aria-label={words.next} className="border-border border-t">
          <div className={`${page} py-16 lg:py-24`}>
            <Link
              href={itemOf(base, 'work', next.slug)}
              className={`${focus} group flex flex-wrap items-end justify-between gap-6`}
            >
              <span>
                <span className="text-muted-foreground">{words.next}</span>
                <span className="mt-2 block font-medium text-5xl tracking-[-0.05em] sm:text-8xl">
                  {next.name}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-10 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none sm:size-14 rtl:rotate-180"
              />
            </Link>
            <Arrive way="ride" className={nextPicture}>
              {next.picture}
            </Arrive>
          </div>
        </nav>
      ) : null}
    </article>
  );
}
