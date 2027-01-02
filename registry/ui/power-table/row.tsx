'use client';

import { ArrowDownToLine, ArrowUpToLine, EllipsisVertical, Trash2 } from 'lucide-react';
import { memo, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/registry/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';
import { type InsertPosition, type PowerTableColumn, sides, type Translate } from './types';
import { type Entry, read } from './use-rows';

export interface RowActions {
  toggle: (id: string) => void;
  edit?: (id: string, key: string, value: string) => void;
  insert?: (id: string, position: InsertPosition) => void;
  remove?: (id: string) => void;
}

function RowView<T>({
  entry,
  index,
  columns,
  height,
  selectable,
  selected,
  menu,
  actions,
  t,
}: {
  entry: Entry<T>;
  index: number;
  columns: PowerTableColumn<T>[];
  height: number;
  selectable: boolean;
  selected: boolean;
  menu: boolean;
  actions: { current: RowActions };
  t: Translate;
}) {
  const row = index + 1;
  return (
    <tr
      aria-rowindex={index + 2}
      data-state={selected ? 'selected' : undefined}
      style={{ height }}
      className="group/row [&>td]:border-b [&>td]:transition-colors hover:[&>td]:bg-muted/50 data-[state=selected]:[&>td]:bg-primary/5"
    >
      {selectable ? (
        <td className="text-center">
          <Checkbox
            aria-label={t('selectRow', { row })}
            checked={selected}
            onCheckedChange={() => actions.current.toggle(entry.id)}
            className="align-middle"
          />
        </td>
      ) : null}
      {columns.map((column) => {
        const value = read(entry.row, column.key);
        const plain = value as ReactNode;
        return (
          <td key={column.key} className={cn('truncate px-4', sides[column.align ?? 'start'])}>
            {column.cell ? (
              column.cell(entry.row)
            ) : column.editable ? (
              <input
                value={String(value ?? '')}
                size={1}
                aria-label={t('cell', { column: column.header || column.key, row })}
                placeholder={t('blank')}
                onChange={(event) =>
                  actions.current.edit?.(entry.id, column.key, event.target.value)
                }
                className="-mx-2 h-9 w-[calc(100%+1rem)] rounded-md bg-transparent px-2 text-base outline-none transition-colors placeholder:text-muted-foreground/60 hover:bg-background focus:bg-background focus:ring-2 focus:ring-ring sm:text-sm"
              />
            ) : (
              plain
            )}
          </td>
        );
      })}
      {menu ? (
        <td className="text-center">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button
                type="button"
                aria-label={t('rowMenu', { row })}
                className="inline-grid size-8 place-items-center rounded-full align-middle text-muted-foreground transition-[opacity,color,background-color] hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring aria-expanded:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover/row:opacity-100"
              >
                <EllipsisVertical aria-hidden="true" className="size-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {actions.current.insert ? (
                <>
                  <DropdownMenuItem onSelect={() => actions.current.insert?.(entry.id, 'before')}>
                    <ArrowUpToLine aria-hidden="true" />
                    {t('insertAbove')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => actions.current.insert?.(entry.id, 'after')}>
                    <ArrowDownToLine aria-hidden="true" />
                    {t('insertBelow')}
                  </DropdownMenuItem>
                </>
              ) : null}
              {actions.current.remove ? (
                <DropdownMenuItem onSelect={() => actions.current.remove?.(entry.id)}>
                  <Trash2 aria-hidden="true" />
                  {t('deleteRow')}
                </DropdownMenuItem>
              ) : null}
            </DropdownMenuContent>
          </DropdownMenu>
        </td>
      ) : null}
      <td aria-hidden="true" />
    </tr>
  );
}

export const Row = memo(RowView) as typeof RowView;
