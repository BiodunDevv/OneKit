import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { ElementType, ReactNode } from 'react';
import { NotchNavbar } from '@/registry/ui/notch-navbar';
import { ThemeButton } from '../shared/theme-button';
import type { CasebookContent } from './types';

export const focus =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4';

export const page = 'mx-auto w-full max-w-7xl px-5 sm:px-8';

export const homeOf = (base: string) => (base === '/' ? '/' : base.replace(/\/$/, ''));
export const at = (base: string, name: string) => `${base.replace(/\/$/, '')}/${name}`;
export const caseOf = (base: string, slug: string) =>
  `${base.replace(/\/$/, '')}/work/${encodeURIComponent(slug)}`;

export interface ShellProps {
  content: CasebookContent;
  base: string;
  path: string;
  link: ElementType;
  children: ReactNode;
}

export function Shell({ content, base, path, link: Link, children }: ShellProps) {
  const { words } = content;
  const home = homeOf(base);
  return (
    <div id="top" data-slot="casebook" className="flex min-h-dvh flex-col text-foreground">
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-foreground px-4 py-2 font-medium text-background text-sm focus-visible:translate-y-0"
      >
        {words.skip}
      </a>
      <NotchNavbar
        inverse
        link={Link}
        homeHref={home}
        homeLabel={`${content.name}, ${words.home}`}
        logo={
          <span className="whitespace-nowrap font-semibold text-base tracking-tight">
            {content.name}
          </span>
        }
        left={[
          { label: words.cases, href: at(base, 'work') },
          { label: words.about, href: at(base, 'about') },
        ]}
        right={[]}
        current={path === '/' ? home : at(base, path.slice(1))}
        tools={<ThemeButton />}
        ctaLabel={words.contact}
        ctaHref={path === '/' || path === '/about' ? '#contact' : `${home}#contact`}
      />
      <main id="main" tabIndex={-1} className="flex-1 pt-[3.125rem] outline-none sm:pt-14">
        {children}
      </main>
      <footer className="border-border border-t">
        <div
          className={`${page} flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8 text-sm`}
        >
          <div>
            <p className="font-semibold">{content.name}</p>
            {content.note ? <p className="mt-1 text-muted-foreground">{content.note}</p> : null}
          </div>
          <ul className="flex flex-wrap items-center gap-x-6">
            {content.links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${focus} flex min-h-11 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground`}
                >
                  {item.label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">({words.newTab})</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#top"
                className={`${focus} flex min-h-11 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground`}
              >
                {words.top}
                <ArrowUp aria-hidden="true" className="size-4" />
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
