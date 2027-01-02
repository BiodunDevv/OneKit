import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { at, focus, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { navItem } from '../shared/turned';
import type { AppMakerContent } from './types';

export const page = 'mx-auto w-full max-w-7xl px-5 sm:px-8';

const weeks = Array.from({ length: 52 }, (_, week) => week * (360 / 52));

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className={className}>
      <circle cx="28" cy="28" r="28" className="fill-primary" />
      <g className="stroke-primary-foreground" strokeWidth="1.3" strokeLinecap="round">
        {weeks.map((turn, week) => (
          <path
            key={turn}
            d={week % 13 ? 'M28 4.5v3.4' : 'M28 4.5v6.4'}
            transform={`rotate(${turn} 28 28)`}
          />
        ))}
      </g>
      <g
        className="fill-none stroke-primary-foreground"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M25.500 21h-6.5v6.200h2.500a3.900 3.9 0 0 1 0 7.8H18" />
        <path d="M30.800 24a3.400 3.4 0 1 1 5.8 2.4L30.500 35H38" />
      </g>
    </svg>
  );
}

export interface HeaderProps {
  content: AppMakerContent;
  base: string;
  path: string;
  link: ElementType;
}

export function Header({ content, base, path, link: Link }: HeaderProps) {
  const { apps, title, words } = content;
  const all = at(base, 'apps');
  const about = { label: words.about, href: at(base, 'about') };
  const releases = { label: words.releases, href: at(base, 'releases') };
  const list = apps.map((item) => ({
    label: item.name,
    about: item.kind,
    href: itemOf(base, 'apps', item.slug),
    picture: item.picture,
  }));
  return (
    <header className="pointer-events-none sticky top-0 z-50 h-16 px-3 pt-2 sm:px-5">
      <div className="pointer-events-auto relative isolate mx-auto flex h-13 max-w-7xl items-center justify-between ps-5 pe-2 text-card-foreground lg:ps-2">
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 drop-shadow-foreground/15 drop-shadow-lg dark:drop-shadow-black/50"
        >
          <span className="block size-full rounded-full bg-card [mask:radial-gradient(circle_2.3rem_at_50%_2.25rem,transparent_calc(100%-0.5px),black)]" />
        </span>
        <Link
          href={homeOf(base)}
          aria-label={`${title}, ${words.home}`}
          className={`${focus} group absolute top-2.5 left-1/2 size-14 -translate-x-1/2 rounded-full`}
        >
          <Logo className="size-full transition-[rotate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[27.7deg] motion-reduce:transition-none" />
        </Link>
        <span aria-hidden="true" className="relative font-semibold tracking-[-0.03em] lg:hidden">
          {title}
        </span>
        <nav aria-label={words.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <Drop
              label={words.apps}
              on={path.startsWith('/apps')}
              className="justify-start px-0 pt-3"
            >
              <div
                data-part="panel"
                className="w-[35rem] origin-[3rem_0] scale-95 rounded-[2.25rem] border border-border bg-popover p-3 text-popover-foreground opacity-0 shadow-2xl shadow-foreground/15 transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/drop:scale-100 group-data-open/drop:opacity-100"
              >
                <ul className="grid grid-cols-4 gap-1 pt-3">
                  {list.map((item, place) => (
                    <li
                      key={item.href}
                      style={{ transitionDelay: `${place * 30}ms` }}
                      className="scale-90 transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/drop:scale-100"
                    >
                      <Link
                        href={item.href}
                        className="group/app flex flex-col items-center rounded-3xl px-1 py-2 text-center focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <span
                          aria-hidden="true"
                          className="block size-20 overflow-hidden rounded-[1.35rem] bg-muted transition-transform duration-200 ease-out group-hover/app:-translate-y-1 group-active/app:scale-95"
                        >
                          {item.picture}
                        </span>
                        <span className="mt-2.5 block font-semibold text-sm">{item.label}</span>
                        <span className="mt-0.5 block text-balance text-muted-foreground text-xs leading-snug">
                          {item.about}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={all}
                  className="mt-4 flex min-h-13 items-center justify-center rounded-[1.5rem] bg-muted font-medium text-sm transition-colors hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {words.allApps}
                </Link>
              </div>
            </Drop>
            {[releases, about].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === at(base, path.slice(1)) ? 'page' : undefined}
                  className={navItem}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative flex items-center gap-1">
          <ThemeButton />
          <Button asChild className="ms-1 rounded-full max-sm:hidden">
            <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
          </Button>
          <PhoneMenu
            className="size-9! lg:hidden"
            label={words.menu}
            closeLabel={words.close}
            link={Link}
            title={
              <>
                <Logo className="size-10" />
                {title}
              </>
            }
            current={`${base.replace(/\/$/, '')}${path}`}
            items={[{ label: words.apps, href: all, items: list }, releases, about]}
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
