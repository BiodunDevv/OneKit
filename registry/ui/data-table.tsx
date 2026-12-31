'use client';

import {
  type ColumnDef,
  columnFacetingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrHas,
  filterFn_includesString,
  globalFilteringFeature,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  type SortingState,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ChevronsUpDown, ListFilter, Search, SearchX, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useId, useMemo, useState } from 'react';
import { EASE_OUT, SPRING_PANEL } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { Button } from '@/registry/ui/button';
import { Checkbox } from '@/registry/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';
import { Pagination } from '@/registry/ui/pagination';
import { Skeleton } from '@/registry/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/registry/ui/table';

export const dataTableMessages = {
  search: 'Search',
  columns: 'Columns',
  clear: 'Clear filters',
  empty: 'No rows match.',
  emptyHint: 'Try another word or clear the filters.',
  none: 'Nothing here yet.',
  selectAll: 'Select every row on this page',
  selectRow: 'Select row {row}',
  selected: '{count} selected',
  clearSelection: 'Clear the selection',
  rows: '{from} to {to} of {total}',
  loading: 'Loading rows',
};

export type DataTableMessages = typeof dataTableMessages;

export interface DataTableColumnMeta {
  label?: string;
  align?: 'start' | 'end';
  phone?: boolean;
  className?: string;
}

const features = tableFeatures({
  columnFilteringFeature,
  columnFacetingFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
    arrHas: filterFn_arrHas,
  },
  sortFns: { alphanumeric: sortFn_alphanumeric, datetime: sortFn_datetime, text: sortFn_text },
  columnMeta: {} as DataTableColumnMeta,
});

// biome-ignore lint/suspicious/noExplicitAny: each column holds its own kind of value
export type DataTableColumn<Row extends RowData> = ColumnDef<typeof features, Row, any>;

export const dataTableColumns = <Row extends RowData>() =>
  createColumnHelper<typeof features, Row>();

export interface DataTableFilter {
  column: string;
  label: string;
  format?: (value: string) => ReactNode;
}

export interface DataTableProps<Row extends RowData> {
  data: Row[];
  columns: DataTableColumn<Row>[];
  getRowId: (row: Row) => string;
  label: string;
  filters?: DataTableFilter[];
  searchable?: boolean;
  selectable?: boolean;
  pageSize?: number;
  defaultSort?: { id: string; desc?: boolean };
  loading?: boolean;
  toolbar?: ReactNode;
  actions?: (rows: Row[], clear: () => void) => ReactNode;
  onRowClick?: (row: Row) => void;
  empty?: ReactNode;
  className?: string;
  labels?: Partial<DataTableMessages>;
}

const noFilters: DataTableFilter[] = [];

export function DataTable<Row extends RowData>({
  data,
  columns,
  getRowId,
  label,
  filters = noFilters,
  searchable = true,
  selectable = false,
  pageSize = 8,
  defaultSort,
  loading = false,
  toolbar,
  actions,
  onRowClick,
  empty,
  className,
  labels,
}: DataTableProps<Row>) {
  const t = useMessages('dataTable', dataTableMessages, labels);
  const still = useReducedMotion();
  const id = useId();
  const [sorting, setSorting] = useState<SortingState>(
    defaultSort ? [{ id: defaultSort.id, desc: defaultSort.desc ?? false }] : [],
  );
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize });
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const matched = useMemo(
    () =>
      columns.map((column) => {
        const key = column.id ?? ('accessorKey' in column ? String(column.accessorKey) : '');
        return column.filterFn || !filters.some((filter) => filter.column === key)
          ? column
          : { ...column, filterFn: 'arrHas' as const };
      }),
    [columns, filters],
  );
  const table = useTable({
    features,
    data,
    columns: matched as DataTableColumn<Row>[],
    getRowId,
    state: { sorting, pagination, rowSelection },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    globalFilterFn: 'includesString',
    enableRowSelection: selectable,
  });

  const rows = table.getRowModel().rows;
  const total = table.getFilteredRowModel().rows.length;
  const query = String(table.state.globalFilter ?? '');
  const filtering = Boolean(query) || table.state.columnFilters.length > 0;
  const picked = selectable ? table.getSelectedRowModel().rows : [];
  const hideable = table.getAllLeafColumns().filter((column) => column.getCanHide());
  const width = table.getVisibleLeafColumns().length + (selectable ? 1 : 0);
  const pages = table.getPageCount();
  const clear = () => {
    table.setGlobalFilter('');
    table.resetColumnFilters(true);
  };
  const cell = (meta?: DataTableColumnMeta) =>
    cn(
      'px-3 @2xl:px-4',
      meta?.align === 'end' && 'text-right tabular-nums',
      meta?.phone === false && '@max-2xl:hidden',
      meta?.className,
    );

  return (
    <section
      aria-label={label}
      className={cn('@container flex w-full min-w-0 flex-col gap-3 text-foreground', className)}
    >
      <div className="flex flex-wrap items-center gap-2">
        {searchable ? (
          <label className="flex h-10 min-w-0 basis-full items-center gap-2 rounded-full border px-3.5 transition-[border-color,box-shadow] focus-within:border-foreground/40 focus-within:ring-2 focus-within:ring-ring/40 @2xl:basis-64">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="search"
              aria-label={`${t('search')}, ${label}`}
              value={query}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
              placeholder={t('search')}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
          </label>
        ) : null}
        {filters.map((filter) => {
          const column = table.getColumn(filter.column);
          if (!column) return null;
          const chosen = (column.getFilterValue() as string[] | undefined) ?? [];
          const counts = [...column.getFacetedUniqueValues()].sort(([a], [b]) =>
            String(a).localeCompare(String(b)),
          );
          return (
            <DropdownMenu key={filter.column}>
              <DropdownMenuTrigger>
                <Button variant="secondary" className="px-3.5">
                  <ListFilter aria-hidden="true" />
                  {filter.label}
                  {chosen.length ? (
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-foreground px-1 text-background text-xs tabular-nums">
                      {chosen.length}
                    </span>
                  ) : null}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-52">
                {counts.map(([value, count]) => (
                  <DropdownMenuCheckboxItem
                    key={String(value)}
                    checked={chosen.includes(value)}
                    onCheckedChange={(on) => {
                      const next = on
                        ? [...chosen, value]
                        : chosen.filter((item) => item !== value);
                      column.setFilterValue(next.length ? next : undefined);
                    }}
                  >
                    <span className="flex w-full items-center justify-between gap-6">
                      {filter.format?.(value) ?? value}
                      <span className="text-muted-foreground text-xs tabular-nums">{count}</span>
                    </span>
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          );
        })}
        {filtering ? (
          <Button variant="ghost" className="px-3" onClick={clear}>
            <X aria-hidden="true" />
            {t('clear')}
          </Button>
        ) : null}
        <span className="flex items-center ml-auto gap-2">
          {hideable.length ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="secondary" className="px-3.5">
                  {t('columns')}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {hideable.map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(on) => column.toggleVisibility(on)}
                  >
                    {column.columnDef.meta?.label ??
                      (typeof column.columnDef.header === 'string'
                        ? column.columnDef.header
                        : column.id)}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
          {toolbar}
        </span>
      </div>

      <div data-part="panel" className="relative overflow-hidden rounded-2xl border bg-card">
        <Table aria-label={label} aria-busy={loading || undefined}>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="hover:bg-transparent">
                {selectable ? (
                  <TableHead className="w-11 pl-3 @2xl:w-12 @2xl:pl-4">
                    <Checkbox
                      aria-label={t('selectAll')}
                      checked={rows.length > 0 && table.getIsAllPageRowsSelected()}
                      indeterminate={
                        table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
                      }
                      disabled={!rows.length || loading}
                      onCheckedChange={(on) => table.toggleAllPageRowsSelected(on)}
                      className="align-middle"
                    />
                  </TableHead>
                ) : null}
                {group.headers.map((header) => {
                  const { column } = header;
                  const { meta } = column.columnDef;
                  const sorted = column.getIsSorted();
                  const Arrow =
                    sorted === 'asc' ? ArrowUp : sorted === 'desc' ? ArrowDown : ChevronsUpDown;
                  const content = header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  );
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        sorted ? (sorted === 'asc' ? 'ascending' : 'descending') : undefined
                      }
                      className={cn('h-11 font-medium text-muted-foreground text-xs', cell(meta))}
                    >
                      {column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={column.getToggleSortingHandler()}
                          className={cn(
                            '-mx-2 inline-flex h-8 items-center gap-1.5 rounded-full px-2 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring',
                            sorted && 'text-foreground',
                          )}
                        >
                          {content}
                          <Arrow
                            aria-hidden="true"
                            className={cn('size-3.5', !sorted && 'opacity-50')}
                          />
                        </button>
                      ) : (
                        content
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading
              ? Array.from({ length: Math.min(pageSize, 6) }, (_, at) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: placeholders never move
                  <TableRow key={at} aria-hidden="true" className="h-14">
                    <TableCell colSpan={width} className="px-4">
                      <Skeleton className="h-4 w-full rounded-full" />
                    </TableCell>
                  </TableRow>
                ))
              : rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? 'selected' : undefined}
                    onClick={
                      onRowClick
                        ? (event) => {
                            if ((event.target as Element).closest('button, a, input, [role=menu]'))
                              return;
                            onRowClick(row.original);
                          }
                        : undefined
                    }
                    className={cn(
                      'h-14 data-[state=selected]:bg-primary/5',
                      onRowClick && 'cursor-pointer',
                    )}
                  >
                    {selectable ? (
                      <TableCell className="w-11 pl-3 @2xl:w-12 @2xl:pl-4">
                        <Checkbox
                          aria-label={t('selectRow', { row: row.id })}
                          checked={row.getIsSelected()}
                          onCheckedChange={(on) => row.toggleSelected(on)}
                          className="align-middle"
                        />
                      </TableCell>
                    ) : null}
                    {row.getVisibleCells().map((item) => (
                      <TableCell key={item.id} className={cell(item.column.columnDef.meta)}>
                        <table.FlexRender cell={item} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
            {!loading && !rows.length ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={width} className="h-56 whitespace-normal text-center">
                  {!filtering && empty ? (
                    empty
                  ) : (
                    <span className="flex flex-col items-center gap-1.5">
                      <SearchX aria-hidden="true" className="mb-1 size-6 text-muted-foreground" />
                      <span className="font-medium">{t(filtering ? 'empty' : 'none')}</span>
                      {filtering ? (
                        <span className="text-muted-foreground">{t('emptyHint')}</span>
                      ) : null}
                    </span>
                  )}
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>

      <div className="flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p role="status" id={`${id}-count`} className="text-muted-foreground text-sm tabular-nums">
          {loading
            ? t('loading')
            : total
              ? t('rows', {
                  from: pagination.pageIndex * pagination.pageSize + 1,
                  to: Math.min((pagination.pageIndex + 1) * pagination.pageSize, total),
                  total,
                })
              : null}
        </p>
        {pages > 1 && !loading ? (
          <Pagination
            totalPages={pages}
            page={pagination.pageIndex + 1}
            onPageChange={(page) => table.setPageIndex(page - 1)}
          />
        ) : null}
      </div>

      <AnimatePresence>
        {picked.length ? (
          <motion.div
            initial={{ opacity: 0, y: still ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: still ? 0 : 16, transition: { duration: 0.16, ease: EASE_OUT } }}
            transition={still ? { duration: 0 } : SPRING_PANEL}
            role="toolbar"
            aria-label={t('selected', { count: picked.length })}
            className="sticky bottom-4 z-10 mx-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border bg-popover p-1.5 shadow-lg"
          >
            <button
              type="button"
              aria-label={t('clearSelection')}
              onClick={() => table.resetRowSelection(true)}
              className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
            <span className="whitespace-nowrap pr-3 pl-1 font-medium text-sm tabular-nums">
              {t('selected', { count: picked.length })}
            </span>
            {actions?.(
              picked.map((row) => row.original),
              () => table.resetRowSelection(true),
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
