import { ArrowRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Arrive, Notes, Opening } from '../shared/arrive';
import { focus, itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { nextPicture } from '../shared/turned';
import { Fan } from './fan';
import { page } from './home';
import { Sunrise } from './sunrise';
import type { DesignStudioContent, DesignStudioProject } from './types';

const heading =
  'text-balance font-semibold text-3xl tracking-[-0.03em] sm:text-5xl sm:leading-[1.05]';

export interface ProjectPageProps {
  content: DesignStudioContent;
  item: DesignStudioProject;
  base: string;
  link: ElementType;
}

export function ProjectPage({ content, item, base, link: Link }: ProjectPageProps) {
  const { projects, words } = content;
  const { detail } = item;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article className={`${page} pb-16`}>
      <header className={`${enter} pt-12 pb-10 sm:pt-20 lg:pb-14`}>
        <h1 className="font-semibold text-[clamp(3.25rem,10vw,9rem)] leading-[0.92] tracking-[-0.055em]">
          {item.name}
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl">{item.about}</p>
          <dl className="flex gap-x-10">
            {[
              [words.role, item.role],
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
      <Arrive way="dawn" className="mx-[calc(50%-50vw)] aspect-[4/5] sm:aspect-auto sm:h-[88svh]">
        {item.picture}
      </Arrive>
      <Opening detail={detail} className="py-24 lg:py-40" />
      <section aria-labelledby="desk-title">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
          <h2 id="desk-title" className={heading}>
            {detail.desk.title}
          </h2>
          <p className="max-w-xl text-pretty text-lg leading-relaxed">{detail.desk.text}</p>
        </div>
        <div className="mx-[calc(50%-50vw)]">
          <Sunrise>{detail.desk.view}</Sunrise>
        </div>
        <Notes detail={detail} className="pt-12" />
      </section>
      <div className="pt-4">
        {item.story.map((part) => (
          <section key={part.title} className="pt-16 lg:pt-24">
            <Rise className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
              <h2 className={heading}>{part.title}</h2>
              <div className="grid gap-5 text-pretty text-lg leading-relaxed">
                {part.text.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Rise>
          </section>
        ))}
      </div>
      <section aria-labelledby="phones-title" className="pt-28 lg:pt-44">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
          <h2 id="phones-title" className={heading}>
            {detail.phones.title}
          </h2>
          <p className="max-w-xl text-pretty text-lg leading-relaxed">{detail.phones.text}</p>
        </div>
        <Fan
          views={detail.phones.views}
          label={detail.phones.title}
          className="mx-[calc(50%-50vw)] mt-10"
        />
      </section>
      <section aria-labelledby="details-title" className="pt-20 lg:pt-28">
        <Rise>
          <h2 id="details-title" className={`${heading} mb-10`}>
            {words.details}
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {item.details.map((part) => (
              <li
                key={part.title}
                data-part="panel"
                className="rounded-3xl border border-border bg-card p-7 text-card-foreground"
              >
                <h3 className="font-semibold text-xl tracking-tight">{part.title}</h3>
                <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">
                  {part.text}
                </p>
              </li>
            ))}
          </ul>
        </Rise>
      </section>
      {next && next !== item ? (
        <nav aria-label={words.next} className="pt-24 lg:pt-32">
          <Link
            href={itemOf(base, 'work', next.slug)}
            className={`${focus} group inline-flex flex-col gap-3`}
          >
            <span className="text-muted-foreground">{words.next}</span>
            <span className="flex items-center gap-4 font-semibold text-5xl tracking-[-0.045em] sm:text-8xl">
              {next.name}
              <ArrowRight
                aria-hidden="true"
                className="size-8 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none rtl:rotate-180"
              />
            </span>
          </Link>
          <Arrive way="dawn" className={nextPicture}>
            {next.picture}
          </Arrive>
        </nav>
      ) : null}
    </article>
  );
}
