import { ArrowRight, X } from 'lucide-react';
import { MessageBubble, MessageBubbleContent } from '@/registry/ui/message-bubble';
import { Arrive, Notes, Opening } from '../shared/arrive';
import { focus, itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { nextPicture } from '../shared/turned';
import { type PageProps, page } from './header';
import { Hours } from './hours';
import { Open } from './open';
import type { AiLabProject } from './types';

const heading = 'text-balance font-semibold text-3xl leading-[1.08] tracking-[-0.04em] sm:text-4xl';
const row = 'grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]';

export function ProjectPage({
  content,
  item,
  base,
  link: Link,
}: PageProps & { item: AiLabProject }) {
  const { projects, words } = content;
  const { detail } = item;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article>
      <header className={`${page} ${enter} pt-36 pb-10 sm:pt-44 lg:pb-14`}>
        <h1 className="text-balance font-semibold text-[clamp(3rem,10.5vw,9rem)] leading-[0.9] tracking-[-0.065em]">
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
      <Arrive way="shutter" className="aspect-[6/5] sm:aspect-auto sm:h-[86svh]">
        {item.picture}
      </Arrive>

      <Opening detail={detail} className={`${page} py-24 lg:py-40`} />

      <section aria-labelledby="desk-title">
        <div className={`${page} text-center`}>
          <h2 id="desk-title" className={`${heading} mx-auto max-w-3xl`}>
            {detail.desk.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
            {detail.desk.text}
          </p>
        </div>
        <div className="py-10 motion-safe:py-0">
          <Open>{detail.desk.view}</Open>
        </div>
        <Notes detail={detail} className={page} />
      </section>

      <div className={`${page} grid gap-4 py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-5 lg:py-28`}>
        <section
          aria-labelledby="talk-title"
          data-part="panel"
          className="flex min-h-96 flex-col justify-between gap-12 rounded-3xl border border-border bg-card p-6 text-card-foreground sm:p-9"
        >
          <h2 id="talk-title" className={heading}>
            {words.talk}
          </h2>
          <div className="grid gap-3">
            <MessageBubble variant="solid" align="end">
              <MessageBubbleContent className="text-base sm:text-lg">
                {item.talk.ask}
              </MessageBubbleContent>
            </MessageBubble>
            <MessageBubble variant="soft" align="start">
              <MessageBubbleContent className="text-base sm:text-lg">
                {item.talk.answer}
              </MessageBubbleContent>
            </MessageBubble>
            <p className="ps-4 text-muted-foreground">{item.talk.from}</p>
          </div>
        </section>
        <section
          aria-labelledby="limits-title"
          className="flex flex-col justify-between gap-12 rounded-3xl bg-foreground p-6 text-background sm:p-9"
        >
          <h2 id="limits-title" className={heading}>
            {words.limits}
          </h2>
          <ul className="grid gap-4 text-lg">
            {item.limits.map((limit) => (
              <li key={limit} className="flex gap-3">
                <X aria-hidden="true" className="mt-1 size-5 shrink-0" strokeWidth={2.5} />
                {limit}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="border-border border-t">
        <div className={`${page} py-20 lg:py-28`}>
          {item.story.map((part) => (
            <section key={part.title} className="not-first:pt-16 lg:not-first:pt-24">
              <Rise className={row}>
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

      <section aria-labelledby="phones-title" className="pb-20 lg:pb-28">
        <div className={`${page} text-center`}>
          <h2 id="phones-title" className={`${heading} mx-auto max-w-3xl`}>
            {detail.phones.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
            {detail.phones.text}
          </p>
        </div>
        <div className="mt-12">
          <Hours views={detail.phones.views} label={detail.phones.title} />
        </div>
      </section>

      <section aria-labelledby="after-title" className="border-border border-t">
        <div className={`${page} ${row} py-20 lg:py-28`}>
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
                <span className="mt-2 block font-semibold text-5xl tracking-[-0.055em] sm:text-8xl">
                  {next.name}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-10 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none sm:size-14 rtl:rotate-180"
              />
            </Link>
            <Arrive way="lid" className={nextPicture}>
              {next.picture}
            </Arrive>
          </div>
        </nav>
      ) : null}
    </article>
  );
}
