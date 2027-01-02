import type { ElementType } from 'react';
import { cn } from '@/lib/utils';
import { Drop } from '../shared/drop';
import { at, focus, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { navItem, turned } from '../shared/turned';
import { Head } from './head';
import type { DualContent } from './types';

export interface PageProps {
  content: DualContent;
  base: string;
  link: ElementType;
}

export const page = 'mx-auto w-full max-w-[90rem] px-4 sm:px-8';

export function Mark({ content, className }: { content: DualContent; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('block w-11 overflow-hidden rounded-b-md bg-(--glaze) px-1 pt-2', className)}
    >
      <span className="relative block h-12 overflow-hidden">
        {content.sides.map((side, index) => (
          <span
            key={side.id}
            className={cn(
              'absolute inset-0',
              index ? '[clip-path:inset(0_0_0_50%)]' : '[clip-path:inset(0_50%_0_0)]',
            )}
          >
            <Head craft={side.craft} />
          </span>
        ))}
      </span>
    </span>
  );
}

export function Header({
  content,
  base,
  path,
  dark,
  glides,
  link: Link,
}: PageProps & { path: string; dark?: boolean; glides?: boolean }) {
  const { name, projects, sides, words } = content;
  const all = projects.map((item) => ({
    label: item.name,
    about: item.who,
    side: item.side,
    href: itemOf(base, 'work', item.slug),
  }));
  return (
    <header
      style={dark ? turned : undefined}
      className={cn(
        'sticky top-0 z-50 border-border border-b bg-background text-foreground',
        glides &&
          'transition-[border-color] delay-300 duration-700 motion-safe:starting:border-transparent',
      )}
    >
      <div
        className={cn(
          page,
          'relative flex h-16 items-center justify-between gap-4',
          glides &&
            'transition-[translate,opacity] delay-100 duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:starting:-translate-y-full motion-safe:starting:opacity-0',
        )}
      >
        <Link
          href={homeOf(base)}
          aria-label={`${name}, ${words.home}`}
          className={`${focus} flex h-full items-start gap-4`}
        >
          <Mark content={content} />
          <span className="self-center font-semibold text-xs uppercase tracking-[0.24em] max-sm:hidden">
            {name}
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label={words.main} className="max-lg:hidden">
            <ul className="flex items-center">
              {sides.map((side) => (
                <li key={side.id}>
                  <Link
                    href={at(base, side.id)}
                    aria-current={path === `/${side.id}` ? 'page' : undefined}
                    className={navItem}
                  >
                    {side.name}
                  </Link>
                </li>
              ))}
              <Drop label={words.work} on={path.startsWith('/work')} className="px-0">
                <div className="grid w-full grid-cols-4 border-border border-b bg-background opacity-0 shadow-xl transition-[clip-path,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(0_0_100%_0)] group-data-open/drop:opacity-100 group-data-open/drop:[clip-path:inset(0_-2%_-20%_-2%)]">
                  <ul className="contents">
                    {all.map((item) => (
                      <li key={item.href} className="border-border border-e last:border-0">
                        <Link
                          href={item.href}
                          className="block h-full px-8 py-8 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-4"
                        >
                          <span className="block text-muted-foreground text-sm">
                            {sides.find(({ id }) => id === item.side)?.name}
                          </span>
                          <span className="mt-6 block font-semibold text-2xl tracking-tight">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-muted-foreground text-sm">
                            {item.about}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Drop>
              <li>
                <Link
                  href={at(base, 'about')}
                  aria-current={path === '/about' ? 'page' : undefined}
                  className={navItem}
                >
                  {words.about}
                </Link>
              </li>
            </ul>
          </nav>
          <ThemeButton />
          <a
            href="#contact"
            className="ms-1 inline-flex h-10 items-center rounded-full bg-foreground px-4.5 font-medium text-background text-sm transition-[scale] duration-150 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
          >
            {words.contact}
          </a>
          <PhoneMenu
            className="size-10! lg:hidden"
            label={words.menu}
            closeLabel={words.close}
            link={Link}
            title={name}
            current={`${base.replace(/\/$/, '')}${path}`}
            items={[
              ...sides.map((item) => ({ label: item.name, href: at(base, item.id) })),
              {
                label: words.work,
                href: itemOf(base, 'work', projects[0]?.slug ?? ''),
                items: all,
              },
              { label: words.about, href: at(base, 'about') },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
