'use client';

import { Terminal, X } from 'lucide-react';
import { type ElementType, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { inverse, navItem, turned } from '../shared/turned';
import { answer } from './command';
import { CommandLine } from './command-line';
import { addressOf } from './go';
import { setLights } from './lights';
import { at, homeOf, projectOf } from './paths';
import type { DevTerminalContent } from './types';

const shape =
  'polygon(0.75rem 0, calc(100% - 0.75rem) 0, 100% 0.75rem, 100% calc(var(--base) - 0.75rem), calc(100% - 0.75rem) var(--base), calc(50% + var(--half) + 0.75rem) var(--base), calc(50% + var(--half)) 100%, calc(50% - var(--half)) 100%, calc(50% - var(--half) - 0.75rem) var(--base), 0.75rem var(--base), 0 calc(var(--base) - 0.75rem), 0 0.75rem)';
const cut =
  'polygon(1rem 0, calc(100% - 1rem) 0, 100% 1rem, 100% calc(100% - 1rem), calc(100% - 1rem) 100%, 1rem 100%, 0 calc(100% - 1rem), 0 1rem)';
const item = `${navItem} h-9 rounded-md`;

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 20" aria-hidden="true" className={className}>
      <path
        d="M2 3l7.500 7L2 17"
        className="fill-none stroke-current"
        strokeWidth="3.4"
        strokeLinecap="square"
      />
      <path
        d="M15 3h9v14h-9Z"
        className="fill-current motion-safe:animate-[console-blink_1.2s_steps(1)_infinite]"
      />
    </svg>
  );
}

export interface HeaderProps {
  content: DevTerminalContent;
  base: string;
  path: string;
  link: ElementType;
}

export function Header({ content, base, path, link: Link }: HeaderProps) {
  const { words } = content;
  const home = homeOf(base);
  const contact = path === '/' || path === '/about' ? '#contact' : `${home}#contact`;
  const sheet = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const jump = useRef<HTMLAnchorElement>(null);
  const [text, setText] = useState('');
  const [goal, setGoal] = useState(home);
  const [unknown, setUnknown] = useState<{ typed: string; near: string } | null>(null);

  function open() {
    const line = document.querySelector<HTMLInputElement>(
      '[data-slot="dev-terminal-screen"] input',
    );
    if (line) {
      scrollTo({ top: 0 });
      line.closest('[data-slot="dev-terminal-screen"]')?.scrollIntoView({ block: 'end' });
      line.focus({ preventScroll: true });
      line.select();
      return;
    }
    setText('');
    setUnknown(null);
    sheet.current?.showModal();
    field.current?.focus();
  }

  const latest = useRef(open);
  latest.current = open;
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const typing = (event.target as Element | null)?.closest?.(
        'input, textarea, select, [contenteditable="true"]',
      );
      if (event.key !== '/' || typing || event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      latest.current();
    };
    addEventListener('keydown', press);
    return () => removeEventListener('keydown', press);
  }, []);

  function run(command: string) {
    const found = answer(command, content);
    if (found.kind === 'unknown') return setUnknown(found);
    sheet.current?.close();
    if (found.kind === 'dark' || found.kind === 'light') return setLights(found.kind === 'dark');
    flushSync(() => setGoal(addressOf(found, base)));
    jump.current?.click();
  }

  return (
    <header
      data-slot="dev-terminal-header"
      className={cn(
        'sticky top-0 z-50 h-14 px-2.5 pt-2 [--base:2.75rem] [--half:5.5rem] sm:px-4',
        inverse,
      )}
    >
      <style>{'@keyframes console-blink{50%{opacity:0}}'}</style>
      <div
        style={turned}
        className="relative grid h-11 grid-cols-[1fr_auto_1fr] items-center px-1.5 text-foreground sm:px-3 md:h-13"
      >
        <span
          aria-hidden="true"
          style={{ clipPath: shape }}
          className="absolute inset-0 bg-background"
        />
        <button
          type="button"
          onClick={open}
          className={cn(item, 'relative justify-self-start self-start mt-1 md:hidden')}
          aria-label={words.command}
        >
          <Terminal aria-hidden="true" className="size-4" />
        </button>
        <nav aria-label={words.main} className="relative hidden h-11 self-start md:block">
          <ul className="flex h-full items-center gap-1">
            <Drop
              label={words.projects}
              on={path.startsWith('/projects')}
              buttonClassName="h-9 rounded-md"
              className="top-11 right-auto -left-3 w-[calc(100vw-2rem)] justify-start px-0 pt-3.5"
            >
              <div
                style={{ clipPath: cut }}
                className="w-[44rem] max-w-full bg-background p-3 pb-4 font-mono text-sm opacity-0 transition-[opacity] duration-150 group-data-open/drop:opacity-100"
              >
                <p aria-hidden="true" className="px-3 pt-1 pb-3 text-muted-foreground">
                  $ ls projects
                </p>
                <ul>
                  {content.projects.map((project, place) => (
                    <li
                      key={project.slug}
                      style={{ transitionDelay: `${place * 45}ms` }}
                      className="opacity-0 transition-opacity duration-100 group-data-open/drop:opacity-100"
                    >
                      <Link
                        href={projectOf(base, project.slug)}
                        className="group/line grid min-h-13 grid-cols-[1.25rem_7rem_1fr_auto] items-center gap-3 px-3 outline-none hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background"
                      >
                        <span
                          aria-hidden="true"
                          className="-translate-x-1 opacity-0 transition-[translate,opacity] duration-150 group-hover/line:translate-x-0 group-hover/line:opacity-100 group-focus-visible/line:translate-x-0 group-focus-visible/line:opacity-100"
                        >
                          &gt;
                        </span>
                        <span className="font-semibold text-base">{project.slug}</span>
                        <span className="font-sans text-current/80 leading-snug">
                          {project.line}
                        </span>
                        <span className="text-current/80 tabular-nums">{project.year}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={at(base, 'projects')}
                  className="mt-2 ms-3 inline-flex min-h-11 items-center px-2 underline underline-offset-4 outline-none hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background"
                >
                  {words.allProjects}
                </Link>
              </div>
            </Drop>
            <li>
              <Link
                href={at(base, 'manual')}
                aria-current={path === '/manual' ? 'page' : undefined}
                className={item}
              >
                {words.manual}
              </Link>
            </li>
            <li>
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
        <Link
          href={home}
          aria-label={`${content.name}, ${words.home}`}
          aria-current={path === '/' ? 'page' : undefined}
          className={cn(
            item,
            'relative gap-2.5 justify-self-center bg-transparent! px-1 font-semibold text-foreground sm:text-base',
          )}
        >
          <Logo className="h-4 w-auto" />
          {content.name}
        </Link>
        <div className="relative flex h-11 items-center justify-end self-start">
          <button
            type="button"
            onClick={open}
            className={cn(item, 'gap-2 max-md:hidden')}
            aria-label={words.command}
          >
            <Terminal aria-hidden="true" className="size-4" />
            <span aria-hidden="true" className="hidden lg:inline">
              {words.command}
            </span>
            <kbd className="grid size-5 place-items-center rounded-md bg-muted font-mono text-xs">
              /
            </kbd>
          </button>
          <ThemeButton />
          <Link href={contact} className={cn(item, 'max-md:hidden')}>
            {words.contact}
          </Link>
          <PhoneMenu
            className="size-10! md:hidden"
            label={words.menu}
            closeLabel={words.close}
            link={Link}
            title={
              <>
                <Logo className="h-4 w-auto" />
                {content.name}
              </>
            }
            current={`${base.replace(/\/$/, '')}${path}`}
            items={[
              {
                label: words.projects,
                href: at(base, 'projects'),
                items: content.projects.map(({ slug }) => ({
                  label: slug,
                  href: projectOf(base, slug),
                })),
              },
              { label: words.manual, href: at(base, 'manual') },
              { label: words.about, href: at(base, 'about') },
            ]}
            action={
              <Button asChild size="lg" className="w-full">
                <Link href={contact}>{words.contact}</Link>
              </Button>
            }
          />
        </div>
      </div>

      <dialog
        ref={sheet}
        aria-label={words.command}
        data-part="sheet"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) =>
          event.key === 'Escape' && !event.defaultPrevented && sheet.current?.close()
        }
        className="mx-auto mt-[14dvh] w-[calc(100%-1.25rem)] max-w-2xl rounded-2xl border border-border bg-popover p-0 text-popover-foreground shadow-2xl backdrop:bg-foreground/30"
      >
        <CommandLine
          ref={field}
          content={content}
          value={text}
          onValue={(value) => {
            setText(value);
            setUnknown(null);
          }}
          onRun={run}
        />
        <div className="flex min-h-12 items-center justify-between gap-4 border-border border-t py-1 ps-5 pe-1.5 text-muted-foreground text-sm">
          <p aria-live="polite">
            {unknown ? words.unknown.replace('{typed}', unknown.typed) : words.commandAbout}
          </p>
          {unknown ? (
            <button
              type="button"
              onClick={() => run(unknown.near)}
              className="min-h-9 rounded-lg px-3 font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {words.didYouMean.replace('{near}', unknown.near)}
            </button>
          ) : (
            <button
              type="button"
              aria-label={words.close}
              onClick={() => sheet.current?.close()}
              className="grid size-9 shrink-0 place-items-center rounded-lg outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </dialog>
      <Link ref={jump} href={goal} hidden tabIndex={-1} aria-hidden="true" data-jump="">
        {words.projects}
      </Link>
    </header>
  );
}
