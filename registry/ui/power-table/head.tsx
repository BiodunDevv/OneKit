'use client';

import {
  ArrowLeftToLine,
  ArrowRightToLine,
  ChevronUp,
  Ellipsis,
  GripVertical,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TOUCH_GESTURE_CLASS } from '@/registry/lib/touch';
import { Checkbox } from '@/registry/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';
import {
  type InsertPosition,
  type PowerTableColumn,
  type SortState,
  sides,
  type Translate,
} from './types';
import type { useColumns } from './use-columns';

export const headCell =
  'sticky top-0 z-10 border-b bg-[color-mix(in_oklab,var(--foreground)_3%,var(--card))] p-0 font-medium text-muted-foreground';

export function HeadCell<T>({
  column,
  index,
  last,
  sort,
  onSort,
  tools,
  resizable,
  reorderable,
  onInsert,
  onDelete,
  onRename,
  t,
}: {
  column: PowerTableColumn<T>;
  index: number;
  last: boolean;
  sort: SortState | null;
  onSort: (key: string) => void;
  tools: ReturnType<typeof useColumns<T>>;
  resizable: boolean;
  reorderable: boolean;
  onInsert?: (key: string, position: InsertPosition) => void;
  onDelete?: (key: string) => void;
  onRename?: (key: string, value: string) => void;
  t: Translate;
}) {
  const { key, header, align = 'start', sortable } = column;
  const sorted = sort?.key === key ? sort.direction : null;
  const { dragging, drop } = tools;
  const names = { column: header || key };
  return (
    <th
      ref={(node) => {
        tools.cells.current[key] = node;
      }}
      scope="col"
      aria-sort={sorted ? (sorted === 'asc' ? 'ascending' : 'descending') : undefined}
      className={cn(
        headCell,
        'group/head',
        dragging &&
          drop === index &&
          'before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-primary',
        dragging &&
          last &&
          drop === index + 1 &&
          'after:absolute after:inset-y-2 after:right-0 after:w-0.5 after:rounded-full after:bg-primary',
      )}
    >
      <div
        className={cn(
          'flex h-full items-center px-4 transition-opacity',
          sides[align],
          dragging === key && 'opacity-40',
        )}
      >
        {reorderable ? (
          <button
            type="button"
            aria-label={t('move', names)}
            {...tools.grip(key)}
            className={cn(
              '-ml-3 grid h-8 w-6 shrink-0 cursor-grab touch-none place-items-center rounded-md text-muted-foreground/60 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing',
              TOUCH_GESTURE_CLASS,
            )}
          >
            <GripVertical aria-hidden="true" className="size-3.5" />
          </button>
        ) : null}
        {sortable ? (
          <button
            type="button"
            onClick={() => onSort(key)}
            className={cn(
              '-mx-2 inline-flex h-8 min-w-0 items-center gap-1 rounded-full px-2 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring',
              sorted && 'text-foreground',
            )}
          >
            <span className="truncate">{header}</span>
            <ChevronUp
              aria-hidden="true"
              className={cn(
                'size-3.5 shrink-0 transition-[rotate,opacity] duration-200 motion-reduce:transition-none',
                sorted === 'desc' && 'rotate-180',
                !sorted && 'opacity-30',
              )}
            />
          </button>
        ) : onRename ? (
          <input
            value={header}
            size={1}
            aria-label={t('rename', names)}
            onChange={(event) => onRename(key, event.target.value)}
            className="-mx-2 h-8 w-full min-w-0 flex-1 truncate rounded-md bg-transparent px-2 font-medium outline-none transition-colors focus:bg-background focus:text-foreground focus:ring-2 focus:ring-ring"
          />
        ) : (
          <span className="truncate">{header}</span>
        )}
        {onInsert || onDelete ? (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button
                type="button"
                aria-label={t('columnMenu', names)}
                className="-mr-2 ml-3 grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-[opacity,color,background-color] hover:bg-background hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring aria-expanded:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover/head:opacity-100"
              >
                <Ellipsis aria-hidden="true" className="size-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {onInsert ? (
                <>
                  <DropdownMenuItem onSelect={() => onInsert(key, 'before')}>
                    <ArrowLeftToLine aria-hidden="true" />
                    {t('insertLeft')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => onInsert(key, 'after')}>
                    <ArrowRightToLine aria-hidden="true" />
                    {t('insertRight')}
                  </DropdownMenuItem>
                </>
              ) : null}
              {onDelete ? (
                <DropdownMenuItem onSelect={() => onDelete(key)}>
                  <Trash2 aria-hidden="true" />
                  {t('deleteColumn')}
                </DropdownMenuItem>
              ) : null}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
      </div>
      {resizable ? (
        <button
          type="button"
          aria-label={t('resize', names)}
          {...tools.edge(key)}
          className={cn(
            'group/edge absolute inset-y-0 right-0 z-10 grid w-3 cursor-col-resize touch-none content-center justify-items-end outline-none pointer-coarse:w-5',
            TOUCH_GESTURE_CLASS,
          )}
        >
          <span className="h-4 w-0.5 rounded-full bg-border transition-[height,background-color] group-hover/edge:h-7 group-hover/edge:bg-primary group-focus-visible/edge:h-7 group-focus-visible/edge:bg-primary group-active/edge:h-7 group-active/edge:bg-primary" />
        </button>
      ) : null}
    </th>
  );
}

export function SelectAll({
  all,
  some,
  onToggle,
  t,
}: {
  all: boolean;
  some: boolean;
  onToggle: () => void;
  t: Translate;
}) {
  return (
    <th scope="col" className={cn(headCell, 'text-center')}>
      <Checkbox
        aria-label={t('selectAll')}
        checked={all}
        indeterminate={some}
        onCheckedChange={onToggle}
        className="align-middle"
      />
    </th>
  );
}
