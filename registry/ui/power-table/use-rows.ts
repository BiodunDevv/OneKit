import { useMemo, useState } from 'react';
import type { PowerTableColumn, SortState } from './types';

export interface Entry<T> {
  id: string;
  row: T;
}

const words = new Intl.Collator(undefined, { numeric: true });

export const read = (row: unknown, key: string) => (row as Record<string, unknown>)[key];

export function useSort<T>(
  entries: Entry<T>[],
  columns: PowerTableColumn<T>[],
  given: SortState | null | undefined,
  first: SortState | null,
  onChange?: (sort: SortState | null) => void,
) {
  const [own, setOwn] = useState(first);
  const sort = given === undefined ? own : given;
  const sorted = useMemo(() => {
    const column = sort && columns.find((item) => item.key === sort.key);
    if (!column) return entries;
    const way = sort.direction === 'asc' ? 1 : -1;
    return entries
      .map((entry) => ({
        entry,
        value: column.sortValue?.(entry.row) ?? read(entry.row, column.key),
      }))
      .sort(
        ({ value: a }, { value: b }) =>
          way *
          (typeof a === 'number' && typeof b === 'number'
            ? a - b
            : words.compare(String(a ?? ''), String(b ?? ''))),
      )
      .map(({ entry }) => entry);
  }, [columns, entries, sort]);
  const toggle = (key: string) => {
    const next: SortState | null =
      sort?.key !== key
        ? { key, direction: 'asc' }
        : sort.direction === 'asc'
          ? { key, direction: 'desc' }
          : null;
    setOwn(next);
    onChange?.(next);
  };
  return { sort, sorted, toggle };
}

export function useSelection<T>(
  entries: Entry<T>[],
  given: string[] | undefined,
  first: string[] | undefined,
  onChange?: (ids: string[]) => void,
) {
  const [own, setOwn] = useState(first ?? []);
  const ids = given ?? own;
  const chosen = useMemo(() => new Set(ids), [ids]);
  const count = useMemo(
    () => (chosen.size ? entries.filter((entry) => chosen.has(entry.id)).length : 0),
    [chosen, entries],
  );
  const all = entries.length > 0 && count === entries.length;
  const commit = (next: Set<string>) => {
    setOwn([...next]);
    onChange?.([...next]);
  };
  return {
    chosen,
    all,
    some: count > 0 && !all,
    toggleAll: () => {
      const next = new Set(chosen);
      for (const { id } of entries) {
        if (all) next.delete(id);
        else next.add(id);
      }
      commit(next);
    },
    toggle: (id: string) => {
      const next = new Set(chosen);
      if (!next.delete(id)) next.add(id);
      commit(next);
    },
  };
}
