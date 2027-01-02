import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { ElementType, ReactNode } from 'react';
import { Header } from './header';
import { focus, page } from './paths';
import type { DevTerminalContent } from './types';

export interface ShellProps {
  content: DevTerminalContent;
  base: string;
  path: string;
  link: ElementType;
  children: ReactNode;
}

export function Shell({ content, base, path, link, children }: ShellProps) {
  const { words } = content;
  return (
    <div
      id="top"
      data-slot="dev-terminal"
      className="flex min-h-dvh flex-col text-foreground [--ink:var(--foreground)] [--paper:var(--card)] dark:[--ink:var(--background)] dark:[--paper:var(--foreground)]"
    >
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-foreground px-4 py-2 font-medium text-background text-sm focus-visible:translate-y-0"
      >
        {words.skip}
      </a>
      <Header content={content} base={base} path={path} link={link} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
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
