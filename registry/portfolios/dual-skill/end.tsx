import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { at, focus } from '../shared/paths';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Head } from './head';
import { type PageProps, page } from './header';
import { icons, pill } from './style';
import type { Side } from './types';

export function End({
  content,
  base,
  link: Link,
  side,
  dark,
}: PageProps & { side: Side; dark?: boolean }) {
  const { name, links, note, words } = content;
  const Icon = icons[side.craft];
  return (
    <footer
      style={dark ? turned : undefined}
      className="overflow-hidden bg-background text-foreground"
    >
      <div className={cn(page, 'grid items-end gap-x-16 pt-20 lg:grid-cols-[7fr_5fr] lg:pt-28')}>
        <div className="lg:self-center lg:pb-24">
          <Big as="p" lines={side.meet} className="text-[clamp(3.4rem,10.5vw,11rem)]" />
          <Link
            href={at(base, side.id)}
            className={cn(pill, 'mt-8 bg-(--glaze) text-(--on-glaze)')}
          >
            <span className="grid size-9 place-items-center rounded-full bg-(--on-glaze) text-(--glaze)">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            {side.enter}
          </Link>
        </div>
        <div className="mx-auto h-[min(52vw,34rem)] w-[min(78%,30rem)] overflow-hidden max-lg:mt-12 max-lg:h-[92vw] max-lg:max-h-[34rem]">
          <Head craft={side.craft} />
        </div>
      </div>
      <div className="relative border-border border-t bg-background">
        <div
          className={cn(
            page,
            'flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-6 text-sm max-sm:pb-24',
          )}
        >
          <ul aria-label={words.elsewhere} className="flex flex-wrap gap-x-7">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${focus} flex min-h-11 items-center font-medium underline-offset-4 hover:underline`}
                >
                  {item.label}
                  <span className="sr-only"> ({words.newTab})</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">{note ?? name}</p>
          <a href="#top" className={`${focus} flex min-h-11 items-center gap-1.5 font-medium`}>
            {words.top}
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
