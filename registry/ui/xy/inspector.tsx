'use client';

import { type CSSProperties, type PointerEvent, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface XYInspectorProps {
  count: number;
  activeIndex: number;
  onActive: (index: number) => void;
  label: string;
  valueText: (index: number) => string;
  mode: 'point' | 'band';
  orientation?: 'horizontal' | 'vertical';
  open: boolean;
  setOpen: (open: boolean) => void;
  tooltipId?: string;
  canHover: boolean;
  onTouchChange?: (touching: boolean) => void;
  className?: string;
  style?: CSSProperties;
}

export function XYInspector({
  count,
  activeIndex,
  onActive,
  label,
  valueText,
  mode,
  orientation = 'horizontal',
  open,
  setOpen,
  tooltipId,
  canHover,
  onTouchChange,
  className,
  style,
}: XYInspectorProps) {
  const pointerDriven = useRef(false);
  const focused = useRef(false);
  const mouseFocus = useRef(false);
  const last = useRef<number | null>(null);
  const index = activeIndex >= 0 ? activeIndex : count - 1;
  const vertical = orientation === 'vertical';
  const inspectPointer = (event: PointerEvent<HTMLInputElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const length = vertical ? bounds.height : bounds.width;
    if (!length || !count) return;
    const offset = vertical ? event.clientY - bounds.top : event.clientX - bounds.left;
    const fraction = Math.min(1, Math.max(0, offset / length));
    const next =
      mode === 'point'
        ? Math.round(fraction * (count - 1))
        : Math.min(count - 1, Math.floor(fraction * count));
    onActive(next);
    if (last.current !== next) setOpen(true);
    last.current = next;
  };
  const step = (next: number) => {
    onActive(Math.min(count - 1, Math.max(0, next)));
    setOpen(true);
  };
  if (!count) return null;
  return (
    <input
      type="range"
      aria-label={label}
      aria-orientation={orientation}
      min={0}
      max={count - 1}
      step={1}
      value={index}
      aria-valuetext={valueText(index)}
      aria-describedby={open && activeIndex >= 0 ? tooltipId : undefined}
      className={cn('absolute m-0 cursor-crosshair touch-pan-y opacity-0', className)}
      style={style}
      onFocus={() => {
        focused.current = true;
        if (!pointerDriven.current) step(index);
      }}
      onBlur={() => {
        focused.current = false;
        mouseFocus.current = false;
        pointerDriven.current = false;
        setOpen(false);
      }}
      onPointerEnter={(event) => {
        if (canHover && event.pointerType !== 'touch') inspectPointer(event);
      }}
      onPointerMove={(event) => {
        if (event.pointerType === 'touch' ? event.buttons === 1 : canHover || event.buttons === 1)
          inspectPointer(event);
      }}
      onPointerLeave={(event) => {
        last.current = null;
        const mouse = event.pointerType !== 'touch' && mouseFocus.current;
        if (!focused.current || pointerDriven.current || mouse) setOpen(false);
      }}
      onPointerDown={(event) => {
        pointerDriven.current = true;
        if (event.pointerType === 'touch') onTouchChange?.(true);
        else mouseFocus.current = true;
        last.current = null;
        inspectPointer(event);
      }}
      onPointerUp={(event) => {
        if (event.pointerType === 'touch') onTouchChange?.(false);
      }}
      onPointerCancel={(event) => {
        pointerDriven.current = false;
        if (event.pointerType === 'touch') onTouchChange?.(false);
        setOpen(false);
      }}
      onClick={() => {
        pointerDriven.current = false;
      }}
      onKeyDown={(event) => {
        pointerDriven.current = false;
        mouseFocus.current = false;
        if (event.key === 'Escape') setOpen(false);
        else if (vertical && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
          event.preventDefault();
          step(index + (event.key === 'ArrowDown' ? 1 : -1));
        } else if (
          [
            'ArrowLeft',
            'ArrowRight',
            'ArrowUp',
            'ArrowDown',
            'Home',
            'End',
            'PageUp',
            'PageDown',
          ].includes(event.key)
        )
          setOpen(true);
      }}
      onChange={(event) => {
        if (pointerDriven.current) return;
        step(Number(event.target.value));
      }}
    />
  );
}
