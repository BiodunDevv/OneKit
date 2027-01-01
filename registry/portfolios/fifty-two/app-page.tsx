import { ArrowRight } from 'lucide-react';
import { Drift } from '../shared/drift';
import { Endless } from '../shared/endless';
import { Notes, Opening, Peek } from '../shared/overview';
import { focus, itemOf } from '../shared/paths';
import { Photo } from '../shared/photo';
import { enter, Rise } from '../shared/rise';
import { page } from './header';
import type { PageProps } from './hero';
import { AppLog } from './log';
import { Pair } from './pair';
import type { FiftyTwoApp } from './types';

const heading = 'text-balance font-semibold text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl';
const row =
  'grid grid-cols-1 gap-x-16 gap-y-8 pt-24 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:pt-36';

export function AppPage({ content, base, link: Link, item }: PageProps & { item: FiftyTwoApp }) {
  const { apps, words } = content;
  const { detail } = item;
  const next = apps[(apps.indexOf(item) + 1) % apps.length];
  return (
    <article>
      <div className="mx-2 sm:mx-3">
        <div
          data-part="picture"
          className="relative h-[72vh] min-h-[30rem] overflow-hidden rounded-[2rem] bg-muted"
        >
          <Drift className="size-full">
            <Photo photo={item.photo} first />
          </Drift>
          <div
            className={`${enter} absolute inset-x-0 top-[9%] mx-auto w-[min(62vw,24rem)] delay-100`}
          >
            {item.screen}
          </div>
        </div>
      </div>
      <div className={page}>
        <header className="grid grid-cols-1 items-end gap-x-16 gap-y-8 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:pt-20">
          <h1
            className={`${enter} font-semibold text-6xl leading-[0.9] tracking-[-0.05em] sm:text-9xl`}
          >
            {item.name}
          </h1>
          <div>
            <p className="text-pretty text-lg leading-relaxed">{item.about}</p>
            <dl className="mt-6 flex gap-x-10">
              {[
                [words.kind, item.kind],
                [words.since, item.year],
              ].map(([name, value]) => (
                <div key={name}>
                  <dt className="text-muted-foreground text-sm">{name}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>
        <Opening detail={detail} className="py-24 lg:py-40" />
        <section aria-labelledby="desk-title">
          <h2 id="desk-title" className={`${heading} mx-auto max-w-3xl text-center`}>
            {detail.desk.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-center text-lg text-muted-foreground leading-relaxed">
            {detail.desk.text}
          </p>
          <div className="mx-[calc(50%-50vw)]">
            <Pair phone={item.screen}>{detail.desk.view}</Pair>
          </div>
          <Notes detail={detail} className="pt-6" />
        </section>
        {item.story.map((part) => (
          <section key={part.title}>
            <Rise className={row}>
              <h2 className={heading}>{part.title}</h2>
              <div className="grid max-w-2xl gap-5 text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                {part.text.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Rise>
          </section>
        ))}
        <section aria-labelledby="phones-title" className="pt-28 lg:pt-44">
          <h2 id="phones-title" className={`${heading} mx-auto max-w-3xl text-center`}>
            {detail.phones.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-center text-lg text-muted-foreground leading-relaxed">
            {detail.phones.text}
          </p>
          <Endless
            shape="focus"
            pace={5.5}
            views={detail.phones.views}
            label={detail.phones.title}
            words={words}
            className="mx-[calc(50%-50vw)] mt-8"
          />
        </section>
        <section aria-labelledby="choices-title">
          <Rise className={row}>
            <h2 id="choices-title" className={heading}>
              {words.choices}
            </h2>
            <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-3">
              {item.choices.map((choice) => (
                <li key={choice.title}>
                  <h3 className="font-semibold text-xl tracking-tight">{choice.title}</h3>
                  <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">
                    {choice.text}
                  </p>
                </li>
              ))}
            </ul>
          </Rise>
        </section>
        <section aria-labelledby="tools-title">
          <Rise className={row}>
            <h2 id="tools-title" className={heading}>
              {words.tools}
            </h2>
            <ul className="flex flex-wrap content-start gap-2">
              {item.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-border px-5 py-2.5 font-medium"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </Rise>
        </section>
        <section aria-labelledby="latest-title">
          <Rise className={row}>
            <h2 id="latest-title" className={heading}>
              {words.latest}
            </h2>
            <AppLog content={content} app={item.slug} />
          </Rise>
        </section>
        {next && next !== item ? (
          <nav aria-label={words.next} className="py-28 lg:py-40">
            <Link
              href={itemOf(base, 'apps', next.slug)}
              className={`${focus} group flex items-center justify-between gap-8`}
            >
              <span>
                <span className="block text-lg text-muted-foreground">{words.next}</span>
                <span className="mt-2 block font-semibold text-5xl tracking-[-0.045em] sm:text-8xl">
                  {next.name}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 motion-reduce:transition-none sm:size-14 rtl:rotate-180"
              />
            </Link>
            <Peek>
              <Photo photo={{ ...next.photo, about: '' }} sizes="90vw" />
            </Peek>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
