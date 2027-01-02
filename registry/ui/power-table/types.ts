import type { ReactNode } from 'react';
import type { useMessages } from '@/registry/lib/i18n';

export type SortDirection = 'asc' | 'desc';

export interface SortState {
  key: string;
  direction: SortDirection;
}

export interface PowerTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'start' | 'center' | 'end';
  width?: number;
  cell?: (row: T) => ReactNode;
  editable?: boolean;
  sortValue?: (row: T) => string | number;
}

export type InsertPosition = 'before' | 'after';

export const powerTableMessages = {
  empty: 'Nothing here yet.',
  selectAll: 'Select every row',
  selectRow: 'Select row {row}',
  cell: '{column}, row {row}',
  blank: 'Empty',
  move: 'Move {column}',
  rename: 'Rename {column}',
  resize: 'Resize {column}',
  columnMenu: '{column} column options',
  rowMenu: 'Row {row} options',
  insertLeft: 'Add a column before',
  insertRight: 'Add a column after',
  deleteColumn: 'Delete column',
  insertAbove: 'Add a row above',
  insertBelow: 'Add a row below',
  deleteRow: 'Delete row',
  loading: 'Loading rows',
};

export type PowerTableMessages = typeof powerTableMessages;
export type Translate = ReturnType<typeof useMessages<PowerTableMessages>>;

export interface PowerTableProps<T> {
  data: T[];
  columns: PowerTableColumn<T>[];
  label: string;
  getRowId?: (row: T, index: number) => string;
  selectable?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  sort?: SortState | null;
  defaultSort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  resizable?: boolean;
  minColumnWidth?: number;
  onColumnResize?: (key: string, width: number) => void;
  reorderable?: boolean;
  onColumnOrderChange?: (keys: string[]) => void;
  onCellEdit?: (rowId: string, key: string, value: string) => void;
  onColumnRename?: (key: string, value: string) => void;
  onInsertRow?: (rowId: string | null, position: InsertPosition) => void;
  onDeleteRow?: (rowId: string) => void;
  onInsertColumn?: (key: string, position: InsertPosition) => void;
  onDeleteColumn?: (key: string) => void;
  rowHeight?: number;
  height?: number;
  onEndReached?: () => void;
  loading?: boolean;
  empty?: ReactNode;
  labels?: Partial<PowerTableMessages>;
  className?: string;
}

export const sides = {
  start: 'text-left justify-start',
  center: 'text-center justify-center',
  end: 'text-right justify-end tabular-nums',
};
