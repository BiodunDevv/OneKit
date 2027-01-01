'use client';

import { ChevronDown } from 'lucide-react';
import {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { navItem } from './turned';

export interface DropProps {
  label: string;
  on?: boolean;
  children: ReactNode;
  className?: string;
  buttonClassName?: string;
}

export function Drop({ label, on, children, className, buttonClassName }: DropProps) {
  const box = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const hovered = useRef(0);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const id = useId();

  const show = useCallback((next: boolean) => {
    clearTimeout(timer.current);
    if (next) setSeen(true);
    setOpen(next);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) show(false);
    };
    const leave = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (box.current?.contains(document.activeElement)) button.current?.focus();
      show(false);
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', leave);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', leave);
    };
  }, [open, show]);

  function move(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    const panel = document.getElementById(id);
    if (!step || !panel) return;
    const inside = panel.contains(document.activeElement);
    if (!inside && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const go = () => {
      const links = [...panel.querySelectorAll('a')];
      const at = links.indexOf(document.activeElement as HTMLAnchorElement);
      links[(at + step + links.length) % links.length]?.focus();
    };
    if (open) return go();
    show(true);
    requestAnimationFrame(go);
  }

  return (
    <li
      ref={box}
      onKeyDown={move}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return;
        if (!open) hovered.current = event.timeStamp;
        show(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return;
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => show(false), 260);
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) show(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={(event) => show(!open || event.timeStamp - hovered.current < 500)}
        className={cn(navItem, on && 'bg-foreground/10', buttonClassName)}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 transition-transform duration-200 ease-out motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: pressing Enter on a link is also a click */}
      {/* biome-ignore lint/a11y/noStaticElementInteractions: it only closes after a link inside it */}
      <div
        id={id}
        data-open={open || undefined}
        onClick={(event) => {
          if ((event.target as Element).closest('a')) show(false);
        }}
        className={cn(
          'group/drop pointer-events-none invisible absolute inset-x-0 top-full z-50 flex justify-center px-3 transition-[visibility] duration-200 data-open:visible data-open:duration-0 data-open:[&>*]:pointer-events-auto motion-reduce:[&_*]:transition-none!',
          className,
        )}
      >
        {seen ? children : null}
      </div>
    </li>
  );
}
