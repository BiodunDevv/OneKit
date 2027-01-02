import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { at, focus, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { navItem, turned } from '../shared/turned';
import { barShape, steppedShape } from './bar';
import { letterOf } from './letter';
import type { WebBuilderContent } from './types';

export const page = 'mx-auto w-full max-w-7xl px-5 sm:px-8';

function Logo({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 8 7" aria-hidden="true" className={className} shapeRendering="crispEdges">
      <path d={letterOf(name)} fill="currentColor" />
    </svg>
  );
}

export interface HeaderProps {
  content: WebBuilderContent;
  base: string;
  path: string;
  link: ElementType;
}

export function Header({ content, base, path, link: Link }: HeaderProps) {
  const { projects, name, words } = content;
  const all = at(base, 'projects');
  const list = projects.map((item) => ({
    label: item.name,
    about: item.kind,
    href: itemOf(base, 'projects', item.slug),
    picture: item.picture,
  }));
  const crew = { label: words.crew, href: at(base, 'crew') };
  const about = { label: words.about, href: at(base, 'about') };
  return (
    <header className="sticky top-0 z-50 h-16 [--bar-text:var(--primary-foreground)] [--bar:var(--primary)]">
      <div
        style={turned}
        className="relative h-full text-foreground [--base:3.25rem] [--drop:0rem] [--step:0.375rem] [--tab:8rem] lg:[--drop:0.375rem]"
      >
        <span
          aria-hidden="true"
          style={{ clipPath: barShape }}
          className="absolute inset-0 bg-background"
        />
        <div
          className={`${page} relative flex items-start justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]`}
        >
          <Link
            href={homeOf(base)}
            aria-label={`${name}, ${words.home}`}
            className={`${focus} group flex h-13 items-center gap-3 justify-self-start font-semibold text-lg tracking-tight`}
          >
            <Logo
              name={name}
              className="h-5 w-auto transition-transform duration-300 [transition-timing-function:steps(4)] group-hover:translate-y-0.5 motion-reduce:transition-none"
            />
            {name}
          </Link>
          <nav aria-label={words.main} className="hidden lg:block">
            <ul className="flex h-16 items-center gap-1">
              <Drop
                label={words.projects}
                on={path.startsWith('/projects')}
                buttonClassName="rounded-none"
                className="pt-2"
              >
                <div
                  style={{ clipPath: steppedShape }}
                  className="w-[52rem] max-w-full -translate-y-3 bg-background p-4 opacity-0 transition-[opacity,translate] duration-200 ease-out group-data-open/drop:translate-y-0 group-data-open/drop:opacity-100"
                >
                  <ul className="grid grid-cols-4 gap-3">
                    {list.map((item, place) => (
                      <li
                        key={item.href}
                        style={{ transitionDelay: `${place * 35}ms` }}
                        className="translate-y-3 transition-[translate] duration-300 ease-out group-data-open/drop:translate-y-0"
                      >
                        <Link
                          href={item.href}
                          className="group/tile block p-1 focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          <span
                            aria-hidden="true"
                            style={{ clipPath: steppedShape }}
                            className="block aspect-square overflow-hidden bg-muted transition-[scale] duration-200 ease-out group-hover/tile:scale-[1.03]"
                          >
                            {item.picture}
                          </span>
                          <span className="mt-3 block font-semibold">{item.label}</span>
                          <span className="mt-0.5 block pb-1 text-muted-foreground text-sm leading-snug">
                            {item.about}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={all}
                    className="mt-3 flex min-h-11 items-center justify-center bg-foreground font-medium text-background text-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                  >
                    {words.allProjects}
                  </Link>
                </div>
              </Drop>
              <li>
                <Link
                  href={crew.href}
                  aria-current={path === '/crew' ? 'page' : undefined}
                  className={`${navItem} rounded-none`}
                >
                  {words.crew}
                </Link>
              </li>
              <li>
                <Link
                  href={about.href}
                  aria-current={path === '/about' ? 'page' : undefined}
                  className={`${navItem} rounded-none`}
                >
                  {words.about}
                </Link>
              </li>
            </ul>
          </nav>
          <div className="flex h-13 items-center gap-1 justify-self-end">
            <ThemeButton />
            <Button asChild className="ms-2 max-sm:hidden">
              <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
            </Button>
            <PhoneMenu
              className="lg:hidden"
              label={words.menu}
              closeLabel={words.close}
              link={Link}
              title={
                <>
                  <Logo name={name} className="h-5 w-auto" />
                  {name}
                </>
              }
              current={`${base.replace(/\/$/, '')}${path}`}
              items={[{ label: words.projects, href: all, items: list }, crew, about]}
              action={
                <Button asChild size="lg" className="w-full">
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
