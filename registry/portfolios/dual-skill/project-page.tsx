import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { at, itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Devices } from './devices';
import { Head } from './head';
import { type PageProps, page } from './header';
import { poster } from './style';
import { System } from './system';
import type { DualProject } from './types';

export function ProjectPage({
  content,
  base,
  link: Link,
  item,
}: PageProps & { item: DualProject }) {
  const { projects, sides, words } = content;
  const index = sides[1].id === item.side ? 1 : 0;
  const other = sides[index ? 0 : 1];
  const next = projects[(projects.indexOf(item) + 1) % projects.length] ?? item;
  return (
    <div
      style={index ? turned : undefined}
      className="overflow-x-clip bg-background text-foreground"
    >
      <article>
        <header
          className={cn(
            page,
            'grid items-end gap-x-16 gap-y-5 pt-12 pb-8 sm:pt-16 lg:grid-cols-[8fr_4fr]',
          )}
        >
          <Big
            as="h1"
            lines={[item.name]}
            className="text-[clamp(4rem,17vw,17rem)] leading-[0.98]!"
          />
          <p className={cn('max-w-md text-pretty text-lg sm:text-xl lg:pb-[2vw]', enter)}>
            {item.line}
          </p>
        </header>
        <div
          data-part="picture"
          className={cn(
            'overflow-hidden bg-(--glaze)',
            item.web ? 'px-4 pt-10 pb-8 sm:px-8 sm:pt-14' : 'px-4 py-12 sm:py-20',
          )}
        >
          <Devices item={item} large />
        </div>
        <div className={page}>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-foreground border-b-2 py-10 lg:grid-cols-5">
            {[[words.who, item.who], [words.year, item.year], ...item.facts].map(
              ([name, value]) => (
                <div key={name}>
                  <dt className="text-muted-foreground text-sm">{name}</dt>
                  <dd className="mt-1 text-pretty font-medium">{value}</dd>
                </div>
              ),
            )}
          </dl>
          <div className="grid gap-y-16 py-16 lg:gap-y-24 lg:py-28">
            {item.story.map((part) => (
              <section key={part.title}>
                <Rise className="grid gap-x-16 gap-y-4 lg:grid-cols-[6fr_6fr]">
                  <h2
                    className={cn(
                      poster,
                      'text-balance text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.08]',
                    )}
                  >
                    {part.title}
                  </h2>
                  <p className="max-w-2xl text-pretty text-lg leading-relaxed sm:text-2xl sm:leading-relaxed">
                    {part.text}
                  </p>
                </Rise>
              </section>
            ))}
          </div>
        </div>
        <section aria-labelledby="parts-title" className="border-border border-t">
          <div
            className={cn(
              page,
              'grid items-center gap-x-12 gap-y-8 pt-16 pb-24 lg:grid-cols-[4fr_7fr] lg:py-24',
            )}
          >
            <h2
              id="parts-title"
              className={cn(poster, 'text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.08]')}
            >
              {words.shows}
            </h2>
            <System parts={item.parts} live />
          </div>
        </section>
      </article>
      <aside style={index ? undefined : turned} className="bg-background text-foreground">
        <div
          className={cn(
            page,
            'grid grid-cols-[6rem_1fr] items-end gap-x-6 pt-12 sm:grid-cols-[14rem_1fr] sm:gap-x-14',
          )}
        >
          <Link
            href={at(base, other.id)}
            aria-label={words.switch.replace('{side}', other.name)}
            className="block h-28 overflow-hidden transition-[translate] duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none sm:h-64"
          >
            <Head craft={other.craft} />
          </Link>
          <div className="self-center pb-12">
            <h2 className="font-medium text-muted-foreground">
              {words.other.replace('{job}', other.job.toLowerCase())}
            </h2>
            <p className="mt-2 max-w-3xl text-pretty font-medium text-xl leading-snug sm:text-4xl">
              {item.other}
            </p>
          </div>
        </div>
      </aside>
      <nav aria-label={words.next} className="bg-(--glaze) text-(--on-glaze)">
        <Link
          href={itemOf(base, 'work', next.slug)}
          className={cn(
            page,
            'group flex items-end justify-between gap-8 py-12 focus-visible:outline-2 focus-visible:outline-current focus-visible:-outline-offset-8 lg:py-16',
          )}
        >
          <span>
            <span className="font-medium">{words.next}</span>
            <span className={cn(poster, 'mt-1 block text-[clamp(3rem,10vw,10rem)] leading-[1.04]')}>
              {next.name}
            </span>
          </span>
          <ArrowRight
            aria-hidden="true"
            className="mb-3 size-10 shrink-0 transition-transform duration-300 group-hover:translate-x-3 motion-reduce:transition-none sm:size-20"
          />
        </Link>
      </nav>
    </div>
  );
}
