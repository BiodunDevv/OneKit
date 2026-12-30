'use client';

import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface ExpandingNavLink {
  label: string;
  href: string;
}

export interface ExpandingNavColumn {
  title: string;
  links: readonly ExpandingNavLink[];
}

export interface ExpandingNavProps extends Omit<ComponentProps<'nav'>, 'children'> {
  items: readonly ExpandingNavLink[];
  columns: readonly ExpandingNavColumn[];
  moreLabel?: string;
  onOpenChange?: (open: boolean) => void;
}

const both = (t: number) => (t < 0.5 ? 16 * t ** 5 : 1 - (2 - 2 * t) ** 5 / 2);
const focus = 'outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset';

export function ExpandingNav({
  items,
  columns,
  moreLabel = 'More',
  onOpenChange,
  className,
  ...props
}: ExpandingNavProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const told = useRef(onOpenChange);
  const still = useReducedMotion();
  const id = useId();

  useEffect(() => {
    told.current = onOpenChange;
  });

  const turn = (to: boolean) => {
    setOpen(to);
    told.current?.(to);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      told.current?.(false);
    };
    const keys = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      more.current?.focus();
    };
    const away = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) close();
    };
    document.addEventListener('keydown', keys);
    document.addEventListener('pointerdown', away);
    return () => {
      document.removeEventListener('keydown', keys);
      document.removeEventListener('pointerdown', away);
    };
  }, [open]);

  const time = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, delay, ease: both };

  return (
    <nav
      ref={root}
      aria-label="Main"
      data-slot="expanding-nav"
      data-part="panel"
      className={cn(
        '@container fixed bottom-6 left-1/2 z-50 w-[min(680px,92vw)] -translate-x-1/2 overflow-hidden rounded-xl border border-foreground/10 bg-background/70 backdrop-blur-xl dark:border-foreground/25 dark:bg-background/75',
        className,
      )}
      {...props}
    >
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0 }}
        transition={time(0.75, open ? 0 : 0.2)}
        className="overflow-hidden"
      >
        <motion.div
          id={id}
          inert={!open}
          initial={false}
          animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.9 }}
          transition={open ? time(0.3, 0.5) : time(0.2)}
          className="p-2.5 pb-0 @xl:h-[310px]"
        >
          <div
            data-part="well"
            className="grid h-full grid-cols-2 gap-y-6 rounded-lg border border-foreground/5 bg-foreground/[0.03] p-5 @xl:grid-flow-col @xl:auto-cols-fr @xl:grid-cols-none"
          >
            {columns.map((column, at) => (
              <div
                key={column.title}
                className={cn(
                  'flex flex-col gap-1',
                  at % 2 && 'border-foreground/20 border-l border-dashed pl-4',
                  at && '@xl:border-foreground/20 @xl:border-l @xl:border-dashed @xl:pl-4',
                )}
              >
                <p className="mb-3 flex items-center gap-2 text-foreground/75 text-sm">
                  <span className="size-1 shrink-0 rounded-full bg-foreground" />
                  {column.title}
                </p>
                <ul className="space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={() => turn(false)}
                        className={cn(
                          'block rounded-md py-2 text-foreground text-sm transition-colors hover:text-foreground/60',
                          focus,
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <div className="flex h-[58px] p-2.5">
        <motion.button
          ref={more}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => turn(!open)}
          initial={false}
          animate={{ flexGrow: open ? 1 : 0 }}
          transition={time(0.2)}
          data-part="well"
          className={cn(
            'flex shrink-0 items-center justify-center gap-2.5 rounded-lg border border-foreground/10 bg-foreground/5 px-5 text-foreground/75 text-sm transition-colors hover:bg-foreground/10 hover:text-foreground aria-expanded:bg-foreground/10 aria-expanded:text-foreground',
            focus,
          )}
        >
          {open ? (
            <X aria-hidden="true" strokeWidth={1.25} className="size-4" />
          ) : (
            <Menu aria-hidden="true" strokeWidth={1.25} className="size-4" />
          )}
          {moreLabel}
        </motion.button>
        <motion.ul
          inert={open}
          initial={false}
          animate={
            open
              ? { opacity: 0, flexGrow: 0, width: 0, marginLeft: 0 }
              : { opacity: 1, flexGrow: 4, width: 'auto', marginLeft: 6 }
          }
          transition={{
            ...time(0.2),
            opacity: open ? time(0.1) : time(0.2, 0.5),
          }}
          className="flex min-w-0 basis-0 items-stretch gap-1.5 overflow-hidden"
        >
          {items.map((item) => (
            <li key={item.label} className="min-w-0 flex-1 nth-[n+3]:hidden @md:nth-[n+3]:block">
              <a
                href={item.href}
                data-part="well"
                className={cn(
                  'flex h-full items-center justify-center rounded-lg border border-foreground/15 px-2 text-center text-muted-foreground text-sm transition-colors hover:border-foreground/40 hover:text-foreground dark:border-foreground/20',
                  focus,
                )}
              >
                <span className="truncate">{item.label}</span>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </nav>
  );
}
