'use client';

import { Terminal, X } from 'lucide-react';
import { type CSSProperties, type ElementType, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '@/lib/utils';
import { ThemeButton } from '../shared/theme-button';
import { answer } from './command';
import { CommandLine } from './command-line';
import { addressOf } from './go';
import { setLights } from './lights';
import { at, homeOf } from './paths';
import type { ConsoleContent } from './types';

const kept =
  '[--bar-back:var(--background)] [--bar-front:var(--foreground)] dark:[--bar-front:color-mix(in_oklab,var(--foreground)_80%,var(--background))]';
const swapped = {
  '--background': 'var(--bar-front)',
  '--foreground': 'var(--bar-back)',
  '--ring': 'var(--bar-back)',
  '--muted': 'color-mix(in oklab, var(--bar-front) 86%, var(--bar-back))',
  '--muted-foreground': 'color-mix(in oklab, var(--bar-back) 72%, var(--bar-front))',
} as CSSProperties;
const item =
  'flex h-9 items-center rounded-lg px-1.5 font-medium text-foreground/75 text-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:text-foreground sm:px-3';

export interface HeaderProps {
  content: ConsoleContent;
  base: string;
  path: string;
  link: ElementType;
}

export function Header({ content, base, path, link: Link }: HeaderProps) {
  const { words } = content;
  const home = homeOf(base);
  const sheet = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const jump = useRef<HTMLAnchorElement>(null);
  const [text, setText] = useState('');
  const [goal, setGoal] = useState(home);
  const [unknown, setUnknown] = useState<{ typed: string; near: string } | null>(null);

  function open() {
    const line = document.querySelector<HTMLInputElement>('[data-slot="console-screen"] input');
    if (line) {
      scrollTo({ top: 0 });
      line.closest('[data-slot="console-screen"]')?.scrollIntoView({ block: 'end' });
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
      data-slot="console-header"
      className={cn('sticky top-0 z-50 h-14 px-2.5 pt-2.5 sm:px-4', kept)}
    >
      <div
        style={swapped}
        className="grid h-11 grid-cols-[1fr_auto_1fr] items-center rounded-2xl bg-background px-1 text-foreground sm:px-1.5"
      >
        <nav aria-label={words.main} className="flex items-center">
          <Link
            href={at(base, 'projects')}
            aria-current={path.startsWith('/projects') ? 'page' : undefined}
            className={item}
          >
            {words.projects}
          </Link>
          <Link
            href={at(base, 'about')}
            aria-current={path === '/about' ? 'page' : undefined}
            className={item}
          >
            {words.about}
          </Link>
        </nav>
        <Link
          href={home}
          aria-label={`${content.name}, ${words.home}`}
          aria-current={path === '/' ? 'page' : undefined}
          className={cn(
            item,
            'whitespace-nowrap font-semibold text-foreground tracking-tight max-[22.4rem]:hidden sm:text-base',
          )}
        >
          {content.name}
        </Link>
        <div className="col-start-3 flex items-center justify-end">
          <button
            type="button"
            onClick={open}
            className={cn(item, 'gap-2')}
            aria-label={words.command}
          >
            <Terminal aria-hidden="true" className="size-4" />
            <span aria-hidden="true" className="hidden md:inline">
              {words.command}
            </span>
            <kbd className="hidden size-5 place-items-center rounded-md bg-muted font-mono text-xs md:grid">
              /
            </kbd>
          </button>
          <ThemeButton />
          <Link
            href={path === '/' || path === '/about' ? '#contact' : `${home}#contact`}
            className={cn(item, 'hidden sm:flex')}
          >
            {words.contact}
          </Link>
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
