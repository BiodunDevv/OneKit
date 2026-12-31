'use client';

import { CheckCheck, FileDown, Forward, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type ComponentProps,
  type KeyboardEvent as KeyEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { PresenceGate } from '@/lib/presence-gate';
import { useScrollLock } from '@/lib/scroll-lock';
import { useControllable } from '@/lib/use-controllable';
import { useFocusTrap } from '@/lib/use-focus-trap';
import { cn } from '@/lib/utils';

export interface SearchTag {
  label: string;
  icon?: ReactNode;
}

export interface SearchAction {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}

export interface SearchResult {
  name: string;
  meta?: string;
  avatar?: string;
  href?: string;
  actions?: readonly SearchAction[];
}

export interface QuickAction {
  label: string;
  icon?: ReactNode;
  shortcut?: string;
  onClick?: () => void;
}

export interface SearchFile {
  name: string;
  ext?: string;
  icon?: ReactNode;
  verified?: boolean;
  onShare?: () => void;
}

export interface CommandSearchProps extends Omit<ComponentProps<'div'>, 'results'> {
  placeholder?: string;
  tags?: readonly SearchTag[];
  tagsLabel?: string;
  results?: readonly SearchResult[];
  resultsLabel?: string;
  quickActions?: readonly QuickAction[];
  files?: readonly SearchFile[];
  onQueryChange?: (query: string) => void;
  onTagsChange?: (tags: readonly SearchTag[]) => void;
  onSelectResult?: (result: SearchResult) => void;
  inline?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  hotkey?: string | null;
}

const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-ring';
const quiet = cn('rounded-md text-muted-foreground transition-colors hover:text-foreground', ring);
const row = 'flex w-full items-center rounded-lg px-2.5 py-2 text-left transition-colors';
const small = 'text-[13px] text-muted-foreground';
const tile =
  'flex size-[30px] shrink-0 items-center justify-center rounded-lg bg-foreground/5 text-muted-foreground [&_svg]:size-[15px]';
const none: readonly never[] = [];

function Panel({
  field,
  placeholder = 'Search',
  tags = none,
  tagsLabel = 'I’m looking for...',
  results = none,
  resultsLabel = 'Last search',
  quickActions = none,
  files = none,
  onQueryChange,
  onTagsChange,
  onSelectResult,
  hotkey,
  onDone,
  className,
  onKeyDown,
  ...props
}: Omit<CommandSearchProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'inline'> & {
  field: RefObject<HTMLInputElement | null>;
  onDone?: () => void;
}) {
  const [query, setQuery] = useState('');
  const [kept, setKept] = useState(tags);
  const [filters, setFilters] = useState(true);
  const words = query.trim().toLowerCase();
  const found = words
    ? results.filter((item) => `${item.name} ${item.meta ?? ''}`.toLowerCase().includes(words))
    : results;

  const keys = (event: KeyEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!by) return;
    const stops = [...event.currentTarget.querySelectorAll<HTMLElement>('input, [data-row]')];
    const at = stops.findIndex((stop) => stop === document.activeElement);
    event.preventDefault();
    stops[(at + by + stops.length) % stops.length]?.focus();
  };

  const drop = (tag: SearchTag) => {
    const next = kept.filter((one) => one !== tag);
    setKept(next);
    onTagsChange?.(next);
    field.current?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: The field and rows inside take the arrow keys.
    <div
      data-slot="command-search"
      onKeyDown={keys}
      data-part="sheet"
      className={cn(
        'mx-auto max-h-full w-full max-w-xl divide-y divide-foreground/5 overflow-y-auto overscroll-contain rounded-2xl border border-foreground/10 bg-popover/85 text-popover-foreground shadow-2xl backdrop-blur-xl',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-1 px-4 py-3.5">
        <Search aria-hidden="true" className="size-[18px] shrink-0 text-muted-foreground" />
        <input
          ref={field}
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            onQueryChange?.(event.target.value);
          }}
          placeholder={placeholder}
          aria-label="Search"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground sm:text-sm"
        />
        {kept.length ? (
          <button
            type="button"
            aria-label="Filters"
            aria-expanded={filters}
            onClick={() => setFilters((on) => !on)}
            className={cn('p-1', quiet)}
          >
            <SlidersHorizontal aria-hidden="true" className="size-[18px]" />
          </button>
        ) : null}
        {hotkey ? (
          <kbd className="ml-1.5 flex items-center gap-0.5 rounded-md border border-foreground/10 bg-foreground/[0.03] px-1.5 py-0.5 font-medium font-sans text-[11px] text-muted-foreground">
            <span className="text-[13px] leading-none">⌘</span>
            {hotkey.toUpperCase()}
          </kbd>
        ) : null}
      </div>

      {filters && kept.length ? (
        <div className="px-4 py-3.5">
          <p className={small}>{tagsLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {kept.map((tag) => (
              <li
                key={tag.label}
                data-part="well"
                className="flex items-center gap-1.5 rounded-full bg-foreground/5 py-1 pr-2 pl-2.5 text-[13px] ring-1 ring-foreground/5 ring-inset [&_svg]:size-4"
              >
                {tag.icon}
                {tag.label}
                <button
                  type="button"
                  onClick={() => drop(tag)}
                  aria-label={`Remove ${tag.label}`}
                  className={cn('relative after:absolute after:-inset-1.5', quiet)}
                >
                  <X aria-hidden="true" className="size-3.5!" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {results.length ? (
        <div>
          <p aria-live="polite" className={cn('px-4 pt-3.5 pb-2', small)}>
            {resultsLabel}
            <span className="ml-2 text-foreground/80">{found.length}</span>
          </p>
          <ul className="px-1.5 pb-1.5">
            {found.map((item) => {
              const inside = (
                <>
                  {item.avatar ? (
                    <img
                      src={item.avatar}
                      alt=""
                      className="size-6 shrink-0 rounded-full object-cover ring-1 ring-foreground/10"
                    />
                  ) : (
                    <span className="size-6 shrink-0 rounded-full bg-muted ring-1 ring-foreground/10" />
                  )}
                  <span className="truncate pl-2.5 text-sm">
                    {item.name}
                    {item.meta ? (
                      <span className="pl-1.5 text-muted-foreground">{item.meta}</span>
                    ) : null}
                  </span>
                </>
              );
              const pick = () => {
                onSelectResult?.(item);
                onDone?.();
              };
              const look = cn(
                'flex min-w-0 flex-1 items-center rounded-lg px-2.5 py-2 text-left',
                ring,
              );
              return (
                <li
                  key={`${item.name} ${item.meta}`}
                  className="group flex items-center rounded-lg pr-2.5 transition-colors hover:bg-foreground/5"
                >
                  {item.href ? (
                    <a data-row="" href={item.href} onClick={pick} className={look}>
                      {inside}
                    </a>
                  ) : (
                    <button data-row="" type="button" onClick={pick} className={look}>
                      {inside}
                    </button>
                  )}
                  {item.actions?.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      aria-label={`${action.label}: ${item.name}`}
                      onClick={action.onClick}
                      className={cn('ml-1 p-1 [&_svg]:size-4', quiet)}
                    >
                      {action.icon}
                    </button>
                  ))}
                </li>
              );
            })}
          </ul>
          {found.length ? null : (
            <p className="px-4 pb-4 text-muted-foreground text-sm">Nothing matches that.</p>
          )}
        </div>
      ) : null}

      {quickActions.length ? (
        <div className="p-1.5">
          <p className={cn('px-2.5 pt-2 pb-1', small)}>Quick actions</p>
          {quickActions.map((action) => (
            <button
              key={action.label}
              type="button"
              data-row=""
              onClick={() => {
                action.onClick?.();
                onDone?.();
              }}
              className={cn(row, ring, 'hover:bg-foreground/5')}
            >
              <span aria-hidden="true" className={tile}>
                {action.icon ?? <Plus />}
              </span>
              <span className="pl-3 text-sm">{action.label}</span>
              {action.shortcut ? (
                <kbd className="ml-auto flex size-[26px] items-center justify-center rounded-md bg-foreground/5 font-sans text-[13px] text-muted-foreground ring-1 ring-foreground/5 ring-inset">
                  {action.shortcut}
                </kbd>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}

      {files.length ? (
        <div className="p-1.5">
          <p className={cn('px-2.5 pt-2 pb-1', small)}>
            Files
            <span className="ml-2 text-foreground/80">{files.length}</span>
          </p>
          {files.map((file) => (
            <div key={`${file.name}${file.ext}`} className={cn(row, 'hover:bg-foreground/5')}>
              <span aria-hidden="true" className={tile}>
                {file.icon ?? <FileDown />}
              </span>
              <span className="flex min-w-0 items-center gap-1.5 pl-3 text-sm">
                <span className="truncate">
                  {file.name}
                  <span className="text-muted-foreground">{file.ext}</span>
                </span>
                {file.verified ? (
                  <CheckCheck role="img" aria-label="Checked" className="size-4 text-success" />
                ) : null}
              </span>
              {file.onShare ? (
                <button
                  type="button"
                  data-row=""
                  onClick={file.onShare}
                  className={cn('ml-auto flex items-center gap-1.5 px-1 text-sm', quiet)}
                >
                  <Forward aria-hidden="true" className="size-4" />
                  Share
                </button>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Dialog({
  close,
  inertGate,
  ...props
}: Omit<CommandSearchProps, 'inline'> & {
  close: () => void;
  inertGate: { isPresent: boolean; gate: object };
}) {
  const box = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const still = useReducedMotion();
  useFocusTrap(inertGate.isPresent, box, { onEscape: close });
  useScrollLock(inertGate.isPresent);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-[12vh]"
      {...inertGate.gate}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close search"
        onClick={close}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm dark:bg-background/60"
      />
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        initial={still ? false : { y: -8, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={still ? undefined : { y: -8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative flex max-h-full w-full max-w-xl"
      >
        <Panel field={field} onDone={close} {...props} />
      </motion.div>
    </motion.div>
  );
}

export function CommandSearch({
  inline = false,
  open,
  defaultOpen = false,
  onOpenChange,
  hotkey = 'k',
  ...props
}: CommandSearchProps) {
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const [body, setBody] = useState<HTMLElement | null>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => setBody(document.body), []);
  useEffect(() => {
    if (!hotkey) return;
    const keys = (event: KeyboardEvent) => {
      if (event.key?.toLowerCase() !== hotkey.toLowerCase() || !(event.metaKey || event.ctrlKey))
        return;
      event.preventDefault();
      if (inline) field.current?.focus();
      else setShown(!shown);
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [hotkey, inline, shown, setShown]);

  if (inline) return <Panel field={field} hotkey={hotkey} {...props} />;
  if (!body) return null;
  return createPortal(
    <AnimatePresence>
      {shown ? (
        <PresenceGate>
          {(gate) => (
            <Dialog close={() => setShown(false)} inertGate={gate} hotkey={hotkey} {...props} />
          )}
        </PresenceGate>
      ) : null}
    </AnimatePresence>,
    body,
  );
}
