import { ArrowRight } from 'lucide-react';
import { Endless } from '../shared/endless';
import { Notes, Opening, Peek, Widen } from '../shared/overview';
import { focus, itemOf } from '../shared/paths';
import { Photo } from '../shared/photo';
import { enter, Rise } from '../shared/rise';
import type { PageProps } from './cards';
import { page } from './header';
import { title } from './home';
import { Square } from './square';
import type { YardProject } from './types';

export function ProjectPage({
  content,
  base,
  link: Link,
  item,
}: PageProps & { item: YardProject }) {
  const { projects, words } = content;
  const { detail } = item;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article className={page}>
      <header className="grid gap-x-16 gap-y-8 pt-14 pb-12 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:pb-16">
        <h1
          className={`${enter} font-semibold text-5xl leading-none tracking-[-0.04em] sm:text-7xl lg:text-8xl`}
        >
          {item.name}
        </h1>
        <div className={`${enter} delay-100`}>
          <p className="text-pretty text-lg leading-relaxed">{item.about}</p>
          <dl className="mt-6 flex gap-x-10">
            {[
              [words.kind, item.kind],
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
      <Widen className="relative mx-[calc(50%-50vw)] aspect-[4/5] sm:aspect-auto sm:h-[88svh]">
        <Photo photo={item.photo} first sizes="100vw" />
        <div className="absolute inset-0 grid place-items-center sm:[&>*]:w-[clamp(0px,62%,60rem)] sm:[&>*[data-tall]]:w-[22%]">
          {item.screen}
        </div>
      </Widen>

      <Opening detail={detail} className="py-24 lg:py-40" />

      <section aria-labelledby="desk-title">
        <h2 id="desk-title" className={`${title} max-w-3xl`}>
          {detail.desk.title}
        </h2>
        <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
          {detail.desk.text}
        </p>
        <div className="mx-[calc(50%-50vw)] mt-10">
          <Square>{detail.desk.view}</Square>
        </div>
        <Notes detail={detail} className="pt-14 lg:pt-20" />
      </section>

      <div className="grid grid-cols-1 gap-x-16 gap-y-14 pt-20 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:pt-28">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-muted-foreground text-sm">{words.tools}</h2>
          <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
            {item.tools.map((tool) => (
              <li
                key={tool}
                className="font-medium max-lg:rounded-full max-lg:border max-lg:px-3.5 max-lg:py-1.5"
              >
                {tool}
              </li>
            ))}
          </ul>
        </aside>
        <div className="grid min-w-0 max-w-3xl grid-cols-1 gap-20">
          {item.story.map((part) => (
            <Rise key={part.title}>
              <section>
                <h2 className={title}>{part.title}</h2>
                <div className="mt-6 grid gap-5 text-pretty text-lg leading-relaxed">
                  {part.text.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </section>
            </Rise>
          ))}
          <Rise>
            <section aria-labelledby="code-title">
              <h2 id="code-title" className={title}>
                {words.code}
              </h2>
              <p className="mt-6 text-pretty text-lg leading-relaxed">{item.code.why}</p>
              <figure
                data-part="panel"
                className="mt-8 overflow-hidden rounded-3xl border border-border bg-card text-card-foreground"
              >
                <figcaption className="border-border border-b px-6 py-3.5 font-mono text-muted-foreground text-sm">
                  {item.code.file}
                </figcaption>
                <pre
                  // biome-ignore lint/a11y/noNoninteractiveTabindex: long lines scroll, so the keyboard needs to reach them
                  tabIndex={0}
                  className="overflow-x-auto p-6 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
                >
                  <code>{item.code.text}</code>
                </pre>
              </figure>
            </section>
          </Rise>
          <Rise>
            <section aria-labelledby="lessons-title">
              <h2 id="lessons-title" className={title}>
                {words.lessons}
              </h2>
              <dl className="mt-8 border-border border-t">
                {item.lessons.map((lesson) => (
                  <div
                    key={lesson.title}
                    className="grid gap-x-8 gap-y-1.5 border-border border-b py-6 sm:grid-cols-[12rem_1fr]"
                  >
                    <dt className="font-semibold text-lg tracking-tight">{lesson.title}</dt>
                    <dd className="text-pretty text-lg text-muted-foreground">{lesson.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </Rise>
        </div>
      </div>

      <section aria-labelledby="phones-title" className="pt-28 lg:pt-40">
        <h2 id="phones-title" className={`${title} max-w-3xl`}>
          {detail.phones.title}
        </h2>
        <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
          {detail.phones.text}
        </p>
        <Endless
          shape="wave"
          views={detail.phones.views}
          label={detail.phones.title}
          words={words}
          className="mx-[calc(50%-50vw)] mt-8"
        />
      </section>

      {next && next !== item ? (
        <nav aria-label={words.next} className="mt-28 border-border border-t">
          <Link
            href={itemOf(base, 'projects', next.slug)}
            className={`${focus} group flex items-center justify-between gap-8 py-12 sm:py-16`}
          >
            <span>
              <span className="block text-muted-foreground">{words.next}</span>
              <span className="mt-3 block font-semibold text-4xl tracking-[-0.03em] sm:text-6xl">
                {next.name}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-8 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 motion-reduce:transition-none rtl:rotate-180"
            />
          </Link>
          <Peek className="mt-0 mb-16 sm:mb-24">
            <Photo photo={{ ...next.photo, about: '' }} sizes="90vw" />
          </Peek>
        </nav>
      ) : null}
    </article>
  );
}
