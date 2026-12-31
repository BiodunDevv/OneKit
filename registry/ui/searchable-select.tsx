'use client';

import { Check, ChevronsUpDown, LoaderCircle, Plus, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SPRING_LAYOUT } from '@/lib/ease';
import { useDismiss } from '@/lib/use-dismiss';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { ListboxPanel } from '@/registry/ui/combobox/listbox-panel';
import { useActiveOption } from '@/registry/ui/combobox/use-active-option';

export const searchableSelectMessages = {
  placeholder: 'Search and pick',
  empty: 'Nothing matches "{query}".',
  none: 'Nothing to pick yet.',
  loading: 'Searching',
  create: 'Add "{query}"',
  clear: 'Clear',
  options: 'Options',
};

export type SearchableSelectMessages = typeof searchableSelectMessages;

export interface SearchableSelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  group?: string;
  keywords?: string[];
  disabled?: boolean;
}

export interface SearchableSelectProps {
  options: SearchableSelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  onSearch?: (query: string) => void;
  onCreate?: (query: string) => void;
  filter?: boolean;
  loading?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  onBlur?: () => void;
  className?: string;
  labels?: Partial<SearchableSelectMessages>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

const CREATE = '\u0000create';

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase();

function rank(option: SearchableSelectOption, query: string) {
  const label = plain(option.label);
  if (label.startsWith(query)) return 0;
  if (label.split(/[\s\-(,./]+/).some((word) => word.startsWith(query))) return 1;
  if (label.includes(query)) return 2;
  const rest = plain([option.description ?? '', ...(option.keywords ?? [])].join(' '));
  return rest.includes(query) ? 3 : -1;
}

function Found({ text, query }: { text: string; query: string }) {
  const at = query && plain(text).length === text.length ? plain(text).indexOf(query) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-transparent font-semibold text-foreground">
        {text.slice(at, at + query.length)}
      </mark>
      {text.slice(at + query.length)}
    </>
  );
}

export function SearchableSelect({
  options,
  value: given,
  defaultValue = null,
  onValueChange,
  onSearch,
  onCreate,
  filter = true,
  loading = false,
  clearable = false,
  disabled = false,
  id: idProp,
  name,
  placeholder,
  onBlur,
  className,
  labels,
  ...aria
}: SearchableSelectProps) {
  const t = useMessages('searchableSelect', searchableSelectMessages, labels);
  const reduce = useReducedMotion() ?? false;
  const own = useId();
  const id = idProp ?? own;
  const [inner, setInner] = useState(defaultValue);
  const value = given === undefined ? inner : given;
  const chosen = options.find((option) => option.value === value);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typed = text.trim();
  const query = plain(typed);

  const shown = useMemo(() => {
    if (!query || !filter) return options;
    return options
      .map((option) => ({ option, at: rank(option, query) }))
      .filter((row) => row.at >= 0)
      .sort((a, b) => a.at - b.at)
      .map((row) => row.option);
  }, [filter, options, query]);

  const groups = useMemo(() => {
    const found = new Map<string, SearchableSelectOption[]>();
    for (const option of shown) {
      const key = option.group ?? '';
      const rows = found.get(key);
      if (rows) rows.push(option);
      else found.set(key, [option]);
    }
    return [...found];
  }, [shown]);

  const canCreate =
    Boolean(onCreate && typed) && !options.some((option) => plain(option.label) === query);
  const rows = useMemo(
    () => [
      ...groups.flatMap(([, items]) => items).filter((option) => !option.disabled),
      ...(canCreate ? [{ value: CREATE }] : []),
    ],
    [canCreate, groups],
  );
  const { activeValue, setActiveValue, moveActive } = useActiveOption({
    open,
    query,
    value: query ? undefined : (value ?? undefined),
    enabledItems: rows,
  });
  const optionId = (item: string) =>
    `${id}-option-${item === CREATE ? 'create' : options.findIndex((o) => o.value === item)}`;

  const show = () => {
    if (disabled || open) return;
    setText('');
    setOpen(true);
    if (typed) onSearch?.('');
  };
  const hide = () => {
    setOpen(false);
    setText('');
  };

  useDismiss(open, hide, root, {
    focusOutside: true,
    ignore: (target) => Boolean(panel.current?.contains(target)),
  });

  const activeId = open && activeValue ? optionId(activeValue) : undefined;
  useEffect(() => {
    if (!activeId || !list.current) return;
    const row = document.getElementById(activeId);
    if (!row) return;
    const box = list.current.getBoundingClientRect();
    const at = row.getBoundingClientRect();
    if (at.top < box.top + 8) list.current.scrollTop -= box.top + 8 - at.top;
    else if (at.bottom > box.bottom - 8) list.current.scrollTop += at.bottom - box.bottom + 8;
  }, [activeId]);

  const change = (next: string | null) => {
    if (given === undefined) setInner(next);
    onValueChange?.(next);
  };
  const choose = (next: string) => {
    if (next === CREATE) onCreate?.(typed);
    else change(next);
    hide();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) show();
      else moveActive(event.key === 'ArrowDown' ? 1 : -1);
    } else if (open && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault();
      moveActive(event.key === 'Home' ? 'first' : 'last');
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (activeValue) choose(activeValue);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      hide();
    }
  };

  const row = (option: SearchableSelectOption) => {
    const active = activeValue === option.value;
    const selected = option.value === value;
    return (
      // biome-ignore lint/a11y/useKeyWithClickEvents: keys are handled by the field
      // biome-ignore lint/a11y/useFocusableInteractive: the field keeps the focus
      <div
        key={option.value}
        id={optionId(option.value)}
        role="option"
        aria-selected={selected}
        aria-disabled={option.disabled || undefined}
        onPointerMove={() => !option.disabled && setActiveValue(option.value)}
        onPointerDown={(event) => event.preventDefault()}
        onClick={() => !option.disabled && choose(option.value)}
        className={cn(
          'relative isolate flex min-h-10 cursor-pointer items-center gap-2.5 rounded-xl px-3 py-1.5 text-sm transition-colors',
          active || selected ? 'text-foreground' : 'text-muted-foreground',
          option.disabled && 'cursor-not-allowed opacity-45',
        )}
      >
        {active ? (
          <motion.span
            aria-hidden="true"
            layoutId={`${id}-active`}
            transition={reduce ? { duration: 0 } : SPRING_LAYOUT}
            className="absolute inset-0 -z-10 rounded-xl bg-foreground/[0.07]"
          />
        ) : null}
        {option.icon ? (
          <span aria-hidden="true" className="flex min-w-5 shrink-0 items-center justify-center">
            {option.icon}
          </span>
        ) : null}
        <span className="min-w-0 flex-1">
          <span className="block truncate">
            <Found text={option.label} query={query} />
          </span>
          {option.description ? (
            <span className="block truncate text-muted-foreground text-xs">
              {option.description}
            </span>
          ) : null}
        </span>
        {selected ? <Check aria-hidden="true" className="size-4 shrink-0" /> : null}
      </div>
    );
  };

  return (
    <div
      ref={root}
      data-state={open ? 'open' : 'closed'}
      className={cn(
        'relative flex h-11 w-full items-center rounded-full border border-border transition-[border-color,box-shadow] hover:border-foreground/30 focus-within:border-foreground/40 focus-within:ring-2 focus-within:ring-ring/40 has-aria-invalid:border-destructive',
        disabled && 'opacity-60',
        className,
      )}
    >
      {chosen?.icon && !open ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-2 flex w-8 items-center justify-center"
        >
          {chosen.icon}
        </span>
      ) : null}
      <input
        {...aria}
        ref={input}
        id={id}
        role="combobox"
        type="text"
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={activeId}
        value={open ? text : (chosen?.label ?? '')}
        placeholder={chosen?.label ?? placeholder ?? t('placeholder')}
        onClick={show}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onChange={(event) => {
          const next = open
            ? event.target.value
            : event.target.value.replace(chosen?.label ?? '', '');
          setText(next);
          setOpen(true);
          onSearch?.(next.trim());
        }}
        className={cn(
          'h-full min-w-0 flex-1 truncate rounded-full bg-transparent pl-3.5 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed sm:text-sm',
          chosen?.icon && !open && 'pl-11',
        )}
      />
      {clearable && chosen && !disabled ? (
        <button
          type="button"
          aria-label={t('clear')}
          onClick={() => {
            change(null);
            input.current?.focus();
          }}
          className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      ) : null}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
        onPointerDown={(event) => event.preventDefault()}
        onClick={() => {
          input.current?.focus();
          if (open) hide();
          else show();
        }}
        className="mr-1 grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground"
      >
        {loading ? (
          <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />
        ) : (
          <ChevronsUpDown className="size-4" />
        )}
      </button>
      {name ? <input type="hidden" name={name} value={value ?? ''} /> : null}
      <ListboxPanel
        name="searchable-select"
        open={open}
        reduce={reduce}
        triggerRef={root}
        contentRef={panel}
        className="bg-popover"
      >
        <div
          ref={list}
          id={`${id}-list`}
          role="listbox"
          aria-label={t('options')}
          aria-busy={loading || undefined}
          className="max-h-72 overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin]"
        >
          {groups.map(([group, items]) =>
            group ? (
              // biome-ignore lint/a11y/useSemanticElements: a group of options
              <div key={group} role="group" aria-label={group} className="pb-1">
                <p
                  aria-hidden="true"
                  className="px-3 pt-2 pb-1 font-medium text-muted-foreground text-xs"
                >
                  {group}
                </p>
                {items.map(row)}
              </div>
            ) : (
              items.map(row)
            ),
          )}
          {canCreate
            ? row({
                value: CREATE,
                label: t('create', { query: typed }),
                icon: <Plus className="size-4" />,
              })
            : null}
        </div>
        <p
          role="status"
          className="px-4 pb-6 pt-2 text-center text-muted-foreground text-sm empty:hidden"
        >
          {!open || rows.length || shown.length
            ? ''
            : loading
              ? t('loading')
              : typed
                ? t('empty', { query: typed })
                : t('none')}
        </p>
      </ListboxPanel>
    </div>
  );
}
