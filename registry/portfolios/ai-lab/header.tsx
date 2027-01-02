import type { ElementType } from 'react';
import { Drop } from '../shared/drop';
import { at, homeOf, itemOf } from '../shared/paths';
import { ThemeButton } from '../shared/theme-button';
import { navItem, turned } from '../shared/turned';
import type { AiLabContent } from './types';

export const page = 'mx-auto w-full max-w-[80rem] px-5 sm:px-8';
export const title =
  'text-balance font-semibold text-4xl leading-[1.04] tracking-[-0.045em] sm:text-6xl';

export const lights = [
  'var(--primary)',
  'color-mix(in oklab, var(--primary) 55%, var(--foreground))',
  'var(--ember-to)',
] as const;

export interface PageProps {
  content: AiLabContent;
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

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" className={className}>
      <path
        d="M17.400 2.7A12 12 0 1 0 25.3 17.2 9.7 9.7 0 0 1 17.4 2.7Z"
        className="fill-current"
      />
      <path
        d="M19.600 6.5h4.300a2.100 2.1 0 0 1 2.1 2.1v2.300a2.100 2.1 0 0 1-2.1 2.1h-2.2L19.400 15v-2.1a2.100 2.1 0 0 1-1.9-2.1V8.600a2.100 2.1 0 0 1 2.1-2.1Z"
        className="fill-(--ember-to)"
      />
    </svg>
  );
}

export function Header({ content, base, path, link: Link }: PageProps & { path: string }) {
  const { name, projects, words } = content;
  const item = `${navItem} max-sm:px-3`;
  return (
    <header className="pointer-events-none sticky top-0 z-50 -mb-20 flex h-20 items-center justify-center px-3 [--bar-text:var(--paper)] [--bar:var(--ink)] dark:[--bar:var(--card)]">
      <div
        style={turned}
        className="pointer-events-auto relative flex h-13 w-full max-w-[27rem] sm:max-w-[34rem] items-center gap-0.5 p-1.5 text-foreground"
      >
        <span aria-hidden="true" className="absolute inset-0 drop-shadow-black/25 drop-shadow-xl">
          <span className="block size-full rounded-full bg-background [mask:radial-gradient(circle_0.7rem_at_calc(100%_-_0.5rem)_0.5rem,transparent_calc(100%-0.5px),black)]" />
        </span>
        <span
          aria-hidden="true"
          className="absolute top-1 right-1 z-[60] size-2 rounded-full bg-(--ember-to) motion-safe:animate-pulse"
        />
        <Link
          href={homeOf(base)}
          aria-label={`${name}, ${words.home}`}
          className={`${item} group relative z-[60] me-auto gap-2.5 font-semibold tracking-[-0.02em]`}
        >
          <Logo className="size-6 transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 motion-reduce:transition-none" />
          <span className="max-[22rem]:hidden">{name}</span>
        </Link>
        <nav aria-label={words.main}>
          <ul className="flex items-center gap-0.5">
            <Drop
              label={words.work}
              on={path.startsWith('/work')}
              buttonClassName="relative z-[60] max-sm:px-3"
              className="top-0 px-0"
            >
              <div className="w-full drop-shadow-2xl drop-shadow-black/25">
                <div className="bg-background p-2 pt-15 transition-[clip-path] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_0_calc(100%-3.25rem)_0_round_1.625rem)] [mask:radial-gradient(circle_0.7rem_at_calc(100%_-_0.5rem)_0.5rem,transparent_calc(100%-0.5px),black)] group-data-open/drop:[clip-path:inset(0_round_1.625rem)]">
                  <ul>
                    {projects.map((project, place) => (
                      <li
                        key={project.slug}
                        style={{ transitionDelay: `${60 + place * 40}ms` }}
                        className="-translate-y-2 opacity-0 transition-[translate,opacity] duration-300 ease-out group-data-open/drop:translate-y-0 group-data-open/drop:opacity-100"
                      >
                        <Link
                          href={itemOf(base, 'work', project.slug)}
                          className="group/row flex items-start gap-3 rounded-[1.25rem] px-3.5 py-3 transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
                        >
                          <span
                            aria-hidden="true"
                            style={{ background: lights[place % lights.length] }}
                            className="mt-2 size-2.5 shrink-0 rounded-full transition-[scale] duration-200 group-hover/row:scale-150"
                          />
                          <span>
                            <span className="block font-semibold">{project.name}</span>
                            <span className="mt-0.5 block text-pretty text-muted-foreground text-sm leading-snug">
                              {project.line}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={at(base, 'tests')}
                    className="mt-1 flex min-h-12 items-center rounded-[1.25rem] px-3.5 font-semibold transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:hidden"
                  >
                    {words.tests}
                  </Link>
                  <Link
                    href={at(base, 'work')}
                    className="mt-1.5 flex min-h-12 items-center justify-center rounded-[1.25rem] bg-foreground font-medium text-background text-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                  >
                    {words.allWork}
                  </Link>
                </div>
              </div>
            </Drop>
            <li className="relative z-[60] max-sm:hidden">
              <Link
                href={at(base, 'tests')}
                aria-current={path === '/tests' ? 'page' : undefined}
                className={item}
              >
                {words.tests}
              </Link>
            </li>
            <li className="relative z-[60]">
              <Link
                href={at(base, 'about')}
                aria-current={path === '/about' ? 'page' : undefined}
                className={item}
              >
                {words.about}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="relative z-[60] me-1.5">
          <ThemeButton />
        </div>
      </div>
    </header>
  );
}
