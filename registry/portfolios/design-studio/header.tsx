import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { at, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { navItem } from '../shared/turned';
import { Menu } from './menu';
import type { DesignStudioContent } from './types';

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M8 20a8 8 0 0 1 16 0Z" className="fill-(--ember-via)" />
      <g
        className="fill-none stroke-(--ember-via) origin-[16px_20px] transition-[rotate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[30deg] motion-reduce:transition-none"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d="M16 8.5V5.500M10.200 10l-1.5-2.6M21.800 10l1.500-2.6M6 14.2l-2.6-1.5M26 14.2l2.600-1.5" />
      </g>
      <path
        d="M3.500 23.5h25M10 27.5h12"
        className="stroke-current"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const shade = 'absolute inset-0 drop-shadow-foreground/15 drop-shadow-lg dark:drop-shadow-black/50';

export interface HeaderProps {
  content: DesignStudioContent;
  base: string;
  path: string;
  link: ElementType;
}

export function Header({ content, base, path, link: Link }: HeaderProps) {
  const { name, projects, words } = content;
  const all = { label: words.allWork, href: at(base, 'work') };
  const about = { label: words.about, href: at(base, 'about') };
  const ways = { label: words.ways, href: at(base, 'week') };
  const list = projects.map((item) => ({
    label: item.name,
    about: item.role,
    year: item.year,
    href: itemOf(base, 'work', item.slug),
    picture: item.picture,
  }));
  return (
    <header className="pointer-events-none sticky top-0 z-50 h-[4.5rem] px-3 pt-3 text-card-foreground sm:px-6">
      <div className="mx-auto flex h-13 max-w-[46rem] items-center">
        <div className="pointer-events-auto relative -me-4 flex h-12 min-w-0 flex-1 items-center ps-5 pe-12">
          <span aria-hidden="true" className={shade}>
            <span className="block size-full rounded-s-full bg-card [mask:radial-gradient(circle_2.05rem_at_calc(100%_+_0.7rem)_50%,transparent_calc(100%-0.5px),black)]" />
          </span>
          <span
            aria-hidden="true"
            className="relative truncate font-semibold tracking-[-0.02em] lg:hidden"
          >
            {name}
          </span>
          <nav aria-label={words.main} className="relative -ms-3.5 hidden lg:block">
            <ul className="flex items-center gap-1">
              <Drop
                label={words.work}
                on={path.startsWith('/work')}
                className="fixed top-[4.5rem] bottom-auto"
              >
                <Menu items={list} all={all} link={Link} />
              </Drop>
              <li>
                <Link
                  href={ways.href}
                  aria-current={path === '/week' ? 'page' : undefined}
                  className={navItem}
                >
                  {words.ways}
                </Link>
              </li>
              <li>
                <Link
                  href={about.href}
                  aria-current={path === '/about' ? 'page' : undefined}
                  className={navItem}
                >
                  {words.about}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <Link
          href={homeOf(base)}
          aria-label={`${name}, ${words.home}`}
          aria-current={path === '/' ? 'page' : undefined}
          className="group pointer-events-auto relative z-10 grid size-13 shrink-0 place-items-center rounded-full bg-card shadow-foreground/15 shadow-lg focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        >
          <Logo className="size-8" />
        </Link>
        <div className="pointer-events-auto relative -ms-4 flex h-12 flex-1 items-center justify-end gap-1 ps-12 pe-1.5">
          <span aria-hidden="true" className={shade}>
            <span className="block size-full rounded-e-full bg-card [mask:radial-gradient(circle_2.05rem_at_-0.7rem_50%,transparent_calc(100%-0.5px),black)]" />
          </span>
          <div className="relative flex items-center gap-1">
            <ThemeButton />
            <Button asChild className="rounded-full max-sm:hidden">
              <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
            </Button>
            <PhoneMenu
              className="size-9! lg:hidden"
              label={words.menu}
              closeLabel={words.close}
              link={Link}
              title={
                <>
                  <Logo className="size-9" />
                  {name}
                </>
              }
              current={`${base.replace(/\/$/, '')}${path}`}
              items={[
                {
                  label: words.work,
                  href: all.href,
                  items: list.map(({ label, href }) => ({ label, href })),
                },
                ways,
                about,
              ]}
              action={
                <Button asChild size="lg" className="w-full rounded-full">
                  <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </header>
  );
}
