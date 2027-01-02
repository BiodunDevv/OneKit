import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { itemOf } from '../shared/paths';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Devices } from './devices';
import { type PageProps, page } from './header';
import { poster } from './style';
import type { DualProject, Side } from './types';

export function Work({
  side,
  items,
  base,
  link: Link,
  words,
  dark,
}: Pick<PageProps, 'base' | 'link'> & {
  side: Side;
  items: DualProject[];
  words: PageProps['content']['words'];
  dark?: boolean;
}) {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16">
      <Big
        id="work-title"
        lines={side.workTitle}
        className={cn(page, 'pt-20 pb-10 text-[clamp(3rem,9vw,9rem)] lg:pt-28 lg:pb-14')}
      />
      {items.map((item, index) => (
        <div
          key={item.slug}
          style={index % 2 === 0 && !dark ? turned : undefined}
          className={cn(
            'overflow-hidden border-border border-t text-foreground',
            dark && index % 2 === 0 ? 'bg-muted' : 'bg-background',
          )}
        >
          <article
            className={cn(
              page,
              'grid items-center gap-x-16 gap-y-10 py-14 lg:grid-cols-[4fr_7fr] lg:py-20',
              index % 2 && 'lg:grid-cols-[7fr_4fr]',
            )}
          >
            <div className={cn(index % 2 && 'lg:order-2')}>
              <h3 className={cn(poster, 'text-[clamp(3rem,6.6vw,6.5rem)] leading-[1.02]')}>
                {item.name}
              </h3>
              <p className="mt-2 font-medium">{item.who}</p>
              <p className="mt-4 max-w-sm text-pretty text-lg text-muted-foreground">{item.line}</p>
              <Link
                href={itemOf(base, 'work', item.slug)}
                className="mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-5.5 font-medium text-background text-sm transition-[scale] duration-150 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
              >
                {words.open.replace('{name}', item.name)}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <Devices item={item} />
          </article>
        </div>
      ))}
    </section>
  );
}
