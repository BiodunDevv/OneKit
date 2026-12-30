'use client';

import { Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, type ReactNode, useId, useState } from 'react';
import { cn } from '@/lib/utils';

export interface BentoItem {
  id: string;
  title: string;
  description?: string;
  visual?: ReactNode;
  details?: ReactNode;
  wide?: boolean;
  tall?: boolean;
}

export interface BentoGridProps extends Omit<ComponentProps<'ul'>, 'children'> {
  items: readonly BentoItem[];
  defaultOpen?: string;
  onOpenChange?: (id: string | null) => void;
}

export function BentoGrid({
  items,
  defaultOpen,
  onOpenChange,
  className,
  ...props
}: BentoGridProps) {
  const base = useId();
  const still = useReducedMotion();
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const move = still ? { duration: 0 } : { type: 'spring' as const, bounce: 0.12, duration: 0.55 };

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    onOpenChange?.(next);
  };

  return (
    <ul
      data-slot="bento-grid"
      className={cn(
        'grid w-full grid-flow-dense auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3',
        className,
      )}
      {...props}
    >
      {items.map((item) => {
        const on = open === item.id;
        const panel = `${base}-${item.id}`;
        return (
          <motion.li
            key={item.id}
            layout={!still}
            transition={move}
            style={{ borderRadius: 24 }}
            onClick={(event) => {
              const target = event.target as Element;
              const inside = target.closest('a, button, input, select, textarea, label');
              if (!item.details || inside || target.closest('[data-bento-details]')) return;
              if (!window.getSelection()?.toString()) toggle(item.id);
            }}
            className={cn(
              item.details && 'cursor-pointer',
              'flex min-w-0 flex-col overflow-hidden border bg-card text-card-foreground',
              item.wide && 'sm:col-span-2',
              item.tall && 'sm:row-span-2',
              on && 'sm:col-span-full',
            )}
          >
            {item.visual ? (
              <motion.div
                layout={still ? false : 'position'}
                transition={move}
                className="relative min-h-28 flex-1 overflow-hidden"
              >
                {item.visual}
              </motion.div>
            ) : null}
            <motion.div
              layout={still ? false : 'position'}
              transition={move}
              className="mt-auto flex items-end gap-3 p-4"
            >
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm">{item.title}</p>
                {item.description ? (
                  <p className="mt-0.5 text-muted-foreground text-sm">{item.description}</p>
                ) : null}
              </div>
              {item.details ? (
                <button
                  type="button"
                  aria-label={`More about ${item.title}`}
                  aria-expanded={on}
                  aria-controls={panel}
                  onClick={() => toggle(item.id)}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-input bg-card transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                >
                  <Plus
                    aria-hidden="true"
                    className={cn(
                      'size-4 transition-transform duration-300 motion-reduce:transition-none',
                      on && 'rotate-45',
                    )}
                  />
                </button>
              ) : null}
            </motion.div>
            {item.details ? (
              <motion.div
                id={panel}
                data-bento-details=""
                hidden={!on}
                layout={still ? false : 'position'}
                transition={move}
                className="cursor-auto border-t px-4 py-4 text-sm leading-relaxed"
              >
                {item.details}
              </motion.div>
            ) : null}
          </motion.li>
        );
      })}
    </ul>
  );
}
