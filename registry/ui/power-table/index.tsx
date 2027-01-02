'use client';

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { Skeleton } from '@/registry/ui/skeleton';
import { HeadCell, headCell, SelectAll } from './head';
import { Row, type RowActions } from './row';
import { type PowerTableProps, powerTableMessages } from './types';
import { useColumns } from './use-columns';
import { useSelection, useSort } from './use-rows';

export type {
  InsertPosition,
  PowerTableColumn,
  PowerTableMessages,
  PowerTableProps,
  SortDirection,
  SortState,
} from './types';
export { powerTableMessages } from './types';

const CHECK = 52;
const MENU = 56;
const SPARE = 8;
const WAITING = 3;
const FLEXIBLE = 140;

export function PowerTable<T>({
  data,
  columns,
  label,
  getRowId,
  selectable = false,
  selected,
  defaultSelected,
  onSelectedChange,
  sort: givenSort,
  defaultSort = null,
  onSortChange,
  resizable = false,
  minColumnWidth = 72,
  onColumnResize,
  reorderable = false,
  onColumnOrderChange,
  onCellEdit,
  onColumnRename,
  onInsertRow,
  onDeleteRow,
  onInsertColumn,
  onDeleteColumn,
  rowHeight = 52,
  height = 440,
  onEndReached,
  loading = false,
  empty,
  labels,
  className,
}: PowerTableProps<T>) {
  const t = useMessages('powerTable', powerTableMessages, labels);
  const viewport = useRef<HTMLElement>(null);
  const asked = useRef(-1);
  const [start, setStart] = useState(0);

  const entries = useMemo(
    () => data.map((row, index) => ({ row, id: getRowId?.(row, index) ?? String(index) })),
    [data, getRowId],
  );
  const tools = useColumns({
    columns,
    minWidth: minColumnWidth,
    onResize: onColumnResize,
    onOrder: onColumnOrderChange,
  });
  const { ordered, widths } = tools;
  const { sort, sorted, toggle } = useSort(entries, columns, givenSort, defaultSort, onSortChange);
  const selection = useSelection(sorted, selected, defaultSelected, onSelectedChange);

  const menu = Boolean(onInsertRow || onDeleteRow);
  const actions = useRef<RowActions>({ toggle: selection.toggle });
  actions.current = {
    toggle: selection.toggle,
    edit: onCellEdit,
    insert: onInsertRow,
    remove: onDeleteRow,
  };

  const room = Math.ceil(height / rowHeight) + SPARE * 2;
  const from = Math.max(0, Math.min(start, sorted.length - room));
  const to = Math.min(sorted.length, from + room);
  const span = ordered.length + 1 + (selectable ? 1 : 0) + (menu ? 1 : 0);
  const waiting = loading ? (sorted.length ? WAITING : Math.ceil(height / rowHeight) - 1) : 0;

  const look = () => {
    const box = viewport.current;
    if (!box) return;
    const first = Math.floor(box.scrollTop / rowHeight) - SPARE;
    setStart(Math.max(0, first - (first % 2)));
    const left = box.scrollHeight - box.scrollTop - box.clientHeight;
    if (!onEndReached || loading || left > rowHeight * 4) return;
    if (asked.current === data.length) return;
    asked.current = data.length;
    onEndReached();
  };
  const latest = useRef(look);
  latest.current = look;
  // biome-ignore lint/correctness/useExhaustiveDependencies: a short page may need the next one at once
  useLayoutEffect(() => {
    if (data.length) latest.current();
  }, [data.length, loading]);

  const sized = ordered.every((column) => widths[column.key] !== undefined);
  const width = ordered.reduce(
    (sum, { key, width: wanted }) =>
      sum + (widths[key] ?? wanted ?? Math.max(FLEXIBLE, minColumnWidth)),
    (selectable ? CHECK : 0) + (menu ? MENU : 0),
  );

  return (
    <div
      data-slot="power-table"
      data-part="panel"
      className={cn(
        'isolate w-full min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground text-sm',
        className,
      )}
    >
      <section
        ref={viewport}
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the keyboard scrolls it
        tabIndex={0}
        onScroll={look}
        className="overflow-auto overscroll-x-contain outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        style={{ height }}
      >
        <table
          aria-label={label}
          aria-rowcount={sorted.length + 1}
          aria-busy={loading || undefined}
          className={cn('table-fixed border-separate border-spacing-0', !sized && 'w-full')}
          style={{ minWidth: `max(100%, ${width}px)` }}
        >
          <colgroup>
            {selectable ? <col style={{ width: CHECK }} /> : null}
            {ordered.map(({ key, width: wanted }) => (
              <col key={key} style={{ width: widths[key] ?? wanted }} />
            ))}
            {menu ? <col style={{ width: MENU }} /> : null}
            {sized ? <col /> : <col style={{ width: 0 }} />}
          </colgroup>
          <thead>
            <tr
              aria-rowindex={1}
              className="select-none"
              style={{ height: Math.min(rowHeight, 48) }}
            >
              {selectable ? (
                <SelectAll
                  all={selection.all}
                  some={selection.some}
                  onToggle={selection.toggleAll}
                  t={t}
                />
              ) : null}
              {ordered.map((column, index) => (
                <HeadCell
                  key={column.key}
                  column={column}
                  index={index}
                  last={index === ordered.length - 1}
                  sort={sort}
                  onSort={toggle}
                  tools={tools}
                  resizable={resizable}
                  reorderable={reorderable}
                  onInsert={onInsertColumn}
                  onDelete={onDeleteColumn}
                  onRename={onColumnRename}
                  t={t}
                />
              ))}
              {menu ? <td aria-hidden="true" className={headCell} /> : null}
              <td aria-hidden="true" className={headCell} />
            </tr>
          </thead>
          <tbody>
            {from > 0 ? (
              <tr style={{ height: from * rowHeight }}>
                <td colSpan={span} className="p-0" />
              </tr>
            ) : null}
            {sorted.slice(from, to).map((entry, at) => (
              <Row
                key={entry.id}
                entry={entry}
                index={from + at}
                columns={ordered}
                height={rowHeight}
                selectable={selectable}
                selected={selection.chosen.has(entry.id)}
                menu={menu}
                actions={actions}
                t={t}
              />
            ))}
            {to < sorted.length ? (
              <tr style={{ height: (sorted.length - to) * rowHeight }}>
                <td colSpan={span} className="p-0" />
              </tr>
            ) : null}
            {Array.from({ length: waiting }, (_, at) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: placeholders never move
              <tr key={`wait-${at}`} style={{ height: rowHeight }}>
                <td colSpan={span} className="border-b px-4">
                  <Skeleton className="h-4 w-full rounded-full" />
                </td>
              </tr>
            ))}
            {!sorted.length && !loading ? (
              <tr>
                <td colSpan={span} className="h-40 text-center text-muted-foreground">
                  {empty ?? t('empty')}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </section>
      <span role="status" className="sr-only">
        {loading ? t('loading') : ''}
      </span>
    </div>
  );
}
