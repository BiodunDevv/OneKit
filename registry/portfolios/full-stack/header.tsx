import type { ElementType } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { at, focus, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { navItem } from '../shared/turned';
import { Board } from './board';
import type { FullStackContent } from './types';

export const page = 'mx-auto w-full max-w-[80rem] px-5 sm:px-8';
export const title =
  'text-balance font-medium text-4xl leading-[1.05] tracking-[-0.04em] sm:text-6xl';

export interface PageProps {
  content: FullStackContent;
  base: string;
  link: ElementType;
}

export function Two({ text: [quiet, loud] }: { text: [string, string] }) {
  return (
    <>
      <span className="text-muted-foreground">{quiet}</span> {loud}
    </>
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('size-6 fill-none stroke-current', className)}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 8h13a4 4 0 0 1 0 8H5M8 12.5 4.5 16 8 19.5" />
      <circle cx="4" cy="8" r="1.4" className="fill-current" />
    </svg>
  );
}

const torn =
  '[mask:radial-gradient(circle_0.5rem_at_0_50%,transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_0.5rem_at_100%_50%,transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_0.5rem_at_var(--tear)_0,transparent_calc(100%-0.5px),black)_intersect,radial-gradient(circle_0.5rem_at_var(--tear)_100%,transparent_calc(100%-0.5px),black)_intersect]';

export function Header({ content, base, path, link: Link }: PageProps & { path: string }) {
  const { name, projects, words } = content;
  const all = { label: words.allWork, href: at(base, 'work') };
  const list = projects.map((item) => ({
    label: item.name,
    about: item.who,
    href: itemOf(base, 'work', item.slug),
  }));
  const stack = { label: words.stack, href: at(base, 'stack') };
  const about = { label: words.about, href: at(base, 'about') };
  return (
    <header className="pointer-events-none sticky top-0 z-50 h-16 px-3 pt-2 [--tear:calc(100%-7rem)] sm:px-5 lg:[--tear:13.5rem]">
      <div className="pointer-events-auto relative isolate mx-auto flex h-13 max-w-[80rem] items-center text-card-foreground">
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 drop-shadow-foreground/15 drop-shadow-lg dark:drop-shadow-black/50"
        >
          <span className={`block size-full rounded-xl bg-card ${torn}`} />
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-y-3 left-(--tear) border-foreground/25 border-s-2 border-dashed"
        />
        <Link
          href={homeOf(base)}
          aria-label={`${name}, ${words.home}`}
          className={`${focus} group relative flex h-full items-center gap-2.5 ps-5 font-semibold tracking-[-0.02em] max-lg:flex-1 lg:w-[13.5rem]`}
        >
          <Mark className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none" />
          {name}
        </Link>
        <nav aria-label={words.main} className="hidden ps-5 lg:block">
          <ul className="flex items-center gap-1">
            <Drop
              label={words.work}
              on={path.startsWith('/work')}
              buttonClassName="rounded-lg"
              className="justify-start px-0 ps-[13.5rem] pt-2"
            >
              <Board items={list} all={all} link={Link} />
            </Drop>
            <li>
              <Link
                href={stack.href}
                aria-current={path === '/stack' ? 'page' : undefined}
                className={`${navItem} rounded-lg`}
              >
                {words.stack}
              </Link>
            </li>
            <li>
              <Link
                href={about.href}
                aria-current={path === '/about' ? 'page' : undefined}
                className={`${navItem} rounded-lg`}
              >
                {words.about}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="relative ms-auto flex items-center gap-1 pe-4">
          <ThemeButton />
          <Button asChild className="ms-1 max-lg:hidden">
            <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
          </Button>
          <PhoneMenu
            className="size-10! lg:hidden"
            label={words.menu}
            closeLabel={words.close}
            link={Link}
            title={
              <>
                <Mark />
                {name}
              </>
            }
            current={`${base.replace(/\/$/, '')}${path}`}
            items={[{ label: words.work, href: all.href, items: list }, stack, about]}
            action={
              <Button asChild size="lg" className="w-full">
                <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
              </Button>
            }
          />
        </div>
      </div>
    </header>
  );
}
