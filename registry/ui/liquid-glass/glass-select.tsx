'use client';

import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { matchRanges, matchSegments } from '@ui-sdk/react/text-match';
import { type CSSProperties, type ReactNode, useMemo, useState } from 'react';

import type { GlassTempo } from './engine';
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from './glass-popup';
import type { GlassSurface } from './glass-surface';

export type GlassSelectOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
  group?: string;
};

export type GlassSelectProps = {
  label: ReactNode;
  options: GlassSelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  search?: string;
  empty?: ReactNode;
  disabled?: boolean;
  name?: string;
  tempo?: GlassTempo;
  surface?: GlassSurface;
  className?: string;
};

const found = (text: string, query: string) =>
  query.trim() ? matchRanges(text, query, 'contains') : [];

const matched = (text: string, query: string) => {
  const ranges = found(text, query);
  return ranges.length
    ? matchSegments(text, ranges).map((s, i) =>
        s.match ? (
          s.text
        ) : (
          <span key={i} className="opacity-60">
            {s.text}
          </span>
        ),
      )
    : text;
};

export function GlassSelect({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  search,
  empty = 'No results',
  disabled,
  name,
  tempo,
  surface,
  className = '',
}: GlassSelectProps) {
  const popup = useGlassPopup({ matchWidth: true, tempo, surface });
  const controlled = value !== undefined ? { value } : {};
  const initial = defaultValue !== undefined ? { defaultValue } : {};

  const [query, setQuery] = useState('');
  const filter = useMemo(() => {
    const groups = new Map(options.map((o) => [o.value, o.group ?? '']));
    return (item: { value: string; label?: string }, typed: string) =>
      !typed.trim() ||
      found(item.label ?? item.value, typed).length > 0 ||
      found(groups.get(item.value) ?? '', typed).length > 0;
  }, [options]);
  const searching = search ? { onQueryChange: (next: string) => setQuery(next), filter } : {};

  const item = (o: GlassSelectOption, i: number) => (
    <SelectItem
      key={o.value}
      value={o.value}
      label={typeof o.label === 'string' ? o.label : undefined}
      disabled={o.disabled}
      style={{ '--glass-i': i } as CSSProperties}
      className={`relative flex h-10 cursor-pointer items-center rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-(--glass-shade,black)/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-(--glass-light,white)/12${search ? ' justify-between gap-3' : ''}`}
    >
      {search && typeof o.label === 'string' ? (
        <span className="min-w-0 truncate">{matched(o.label, query)}</span>
      ) : (
        o.label
      )}
      {search && (
        <SelectItemIndicator className="shrink-0">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </SelectItemIndicator>
      )}
    </SelectItem>
  );
  const runs: { group?: string; from: number; options: GlassSelectOption[] }[] = [];
  options.forEach((o, i) => {
    const last = runs.at(-1);
    if (last && last.group === o.group) last.options.push(o);
    else runs.push({ group: o.group, from: search ? i + 1 : i, options: [o] });
  });
  const list = (
    <SelectList
      className={`max-h-72 overflow-y-auto rounded-[18px] outline-none${search ? ' overscroll-contain' : ''}`}
    >
      {runs.map(({ group, from, options }) =>
        group ? (
          <SelectGroup key={`${group} ${options[0]!.value}`}>
            <SelectGroupLabel
              data-glass-item=""
              style={{ '--glass-i': from, '--glass-base': 0.55 } as CSSProperties}
              className="px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 select-none"
            >
              {group}
            </SelectGroupLabel>
            {options.map((o, i) => item(o, from + i))}
          </SelectGroup>
        ) : (
          options.map((o, i) => item(o, from + i))
        ),
      )}
    </SelectList>
  );

  return (
    <Select
      {...controlled}
      {...initial}
      {...searching}
      onValueChange={(next: unknown) => onValueChange?.((next as string | null) ?? null)}
      placeholder={placeholder}
      disabled={disabled}
      name={name}
    >
      <div className={`flex w-64 flex-col gap-2 ${className}`}>
        <SelectLabel className="text-sm font-medium text-(--glass-ink,black) dark:text-(--glass-light,white)">
          {label}
        </SelectLabel>
        <SelectTrigger
          data-glass-host=""
          className="flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-(--glass-shade,black)/10 bg-(--glass-light,white)/60 pr-4 pl-5 text-[15px] font-medium text-(--glass-ink,black) outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-(--glass-light,white)/15 dark:bg-(--glass-light,white)/10 dark:text-(--glass-light,white) data-[glass-tone=dark]:text-(--glass-light,white) data-[glass-tone=light]:text-(--glass-ink,black)"
        >
          <GlassPopupAnchor popup={popup} />
          <SelectValue />
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0 opacity-60"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </SelectTrigger>
      </div>
      <SelectContent
        data-glass-popup=""
        data-glass-skip=""
        sideOffset={12}
        className="rounded-3xl p-1.5 text-[15px] text-(--glass-ink,black) outline-none data-[glass-tone=dark]:text-(--glass-light,white) data-[glass-tone=light]:text-(--glass-ink,black)"
      >
        <GlassPopupSurface popup={popup} />
        {search ? (
          <div data-glass-list="">
            <div data-glass-item="" style={{ '--glass-i': 0 } as CSSProperties}>
              <div className="flex h-10 items-center gap-2.5 px-3.5">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-4 shrink-0 opacity-60"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <SelectInput
                  aria-label={search}
                  placeholder={search}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="h-full min-w-0 flex-1 bg-transparent font-medium text-[16px] outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]"
                />
              </div>
              <div aria-hidden className="mx-3.5 mb-1.5 h-px bg-current/10" />
            </div>
            {list}
            <SelectEmpty className="text-center text-sm opacity-60 not-empty:px-4 not-empty:py-6">
              {empty}
            </SelectEmpty>
          </div>
        ) : (
          list
        )}
      </SelectContent>
    </Select>
  );
}

export default GlassSelect;
