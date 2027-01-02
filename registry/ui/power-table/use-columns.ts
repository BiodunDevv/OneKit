import { type KeyboardEvent, type PointerEvent, useMemo, useRef, useState } from 'react';
import { capturePointer, releasePointer } from '@/registry/lib/touch';
import type { PowerTableColumn } from './types';

const STEP = 16;

export function useColumns<T>({
  columns,
  minWidth,
  onResize,
  onOrder,
}: {
  columns: PowerTableColumn<T>[];
  minWidth: number;
  onResize?: (key: string, width: number) => void;
  onOrder?: (keys: string[]) => void;
}) {
  const cells = useRef<Record<string, HTMLTableCellElement | null>>({});
  const [order, setOrder] = useState(() => columns.map((column) => column.key));
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [drop, setDrop] = useState<number | null>(null);
  const resizing = useRef<{ key: string; from: number; width: number; now: number } | null>(null);

  const ordered = useMemo(() => {
    const byKey = new Map(columns.map((column) => [column.key, column]));
    const keys = order.filter((key) => byKey.has(key));
    for (const [at, column] of columns.entries()) {
      if (keys.includes(column.key)) continue;
      const before = columns[at - 1];
      keys.splice(before ? keys.indexOf(before.key) + 1 : 0, 0, column.key);
    }
    return keys.flatMap((key) => byKey.get(key) ?? []);
  }, [columns, order]);

  const move = (key: string, to: number) => {
    const keys = ordered.map((column) => column.key);
    const from = keys.indexOf(key);
    const target = Math.max(0, Math.min(keys.length - 1, to));
    if (from < 0 || from === target) return;
    keys.splice(from, 1);
    keys.splice(target, 0, key);
    setOrder(keys);
    onOrder?.(keys);
  };

  const gapAt = (x: number) => {
    const at = ordered.findIndex((column) => {
      const box = cells.current[column.key]?.getBoundingClientRect();
      return box && x < box.left + box.width / 2;
    });
    return at < 0 ? ordered.length : at;
  };

  const endMove = (event: PointerEvent, keep: boolean) => {
    releasePointer(event.currentTarget, event.pointerId);
    if (keep && dragging && drop !== null) {
      const from = ordered.findIndex((column) => column.key === dragging);
      move(dragging, drop > from ? drop - 1 : drop);
    }
    setDragging(null);
    setDrop(null);
  };

  const grip = (key: string) => ({
    onPointerDown: (event: PointerEvent) => {
      if (event.button !== 0) return;
      setDragging(key);
      capturePointer(event.currentTarget, event.pointerId);
    },
    onPointerMove: (event: PointerEvent) => {
      if (dragging === key) setDrop(gapAt(event.clientX));
    },
    onPointerUp: (event: PointerEvent) => endMove(event, true),
    onPointerCancel: (event: PointerEvent) => endMove(event, false),
    onKeyDown: (event: KeyboardEvent) => {
      const by = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
      if (!by) return;
      event.preventDefault();
      const button = event.currentTarget as HTMLElement;
      move(key, ordered.findIndex((column) => column.key === key) + by);
      requestAnimationFrame(() => button.focus());
    },
  });

  const measured = () =>
    Object.fromEntries(
      ordered.map((column) => [
        column.key,
        widths[column.key] ??
          Math.round(cells.current[column.key]?.getBoundingClientRect().width || minWidth),
      ]),
    );

  const endResize = (event: PointerEvent) => {
    releasePointer(event.currentTarget, event.pointerId);
    const state = resizing.current;
    resizing.current = null;
    if (state) onResize?.(state.key, state.now);
  };

  const edge = (key: string) => ({
    onPointerDown: (event: PointerEvent) => {
      if (event.button !== 0) return;
      event.preventDefault();
      const all = measured();
      const width = all[key] ?? minWidth;
      resizing.current = { key, from: event.clientX, width, now: width };
      setWidths(all);
      capturePointer(event.currentTarget, event.pointerId);
    },
    onPointerMove: (event: PointerEvent) => {
      const state = resizing.current;
      if (!state) return;
      state.now = Math.max(minWidth, Math.round(state.width + event.clientX - state.from));
      setWidths((was) => ({ ...was, [state.key]: state.now }));
    },
    onPointerUp: endResize,
    onPointerCancel: endResize,
    onKeyDown: (event: KeyboardEvent) => {
      const by = event.key === 'ArrowLeft' ? -STEP : event.key === 'ArrowRight' ? STEP : 0;
      if (!by) return;
      event.preventDefault();
      const all = measured();
      const width = Math.max(minWidth, (all[key] ?? minWidth) + by);
      setWidths({ ...all, [key]: width });
      onResize?.(key, width);
    },
  });

  return { ordered, widths, cells, dragging, drop, grip, edge };
}
