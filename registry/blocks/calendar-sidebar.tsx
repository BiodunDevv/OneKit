'use client';

import { ChevronRight, PanelRight, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useState } from 'react';
import { EASE_OUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import {
  AnimatedSidebar,
  AnimatedSidebarContent,
  AnimatedSidebarFooter,
  AnimatedSidebarHeader,
  AnimatedSidebarInset,
  type AnimatedSidebarProps,
  AnimatedSidebarProvider,
  AnimatedSidebarTrigger,
} from '@/registry/ui/animated-sidebar';
import { Button } from '@/registry/ui/button';
import { Calendar } from '@/registry/ui/calendar';
import { Checkbox } from '@/registry/ui/checkbox';

export const calendarSidebarMessages = {
  label: 'Calendar',
  toggle: 'Show or hide the calendar',
  add: 'New event',
};

export type CalendarSidebarMessages = typeof calendarSidebarMessages;

export interface CalendarSidebarGroup {
  name: string;
  calendars: { id: string; name: string; dot?: string }[];
}

export interface CalendarSidebarProps {
  groups: CalendarSidebarGroup[];
  date?: Date;
  defaultDate?: Date;
  onDateChange?: (date: Date) => void;
  shown?: string[];
  defaultShown?: string[];
  onShownChange?: (ids: string[]) => void;
  onAdd?: () => void;
  account?: ReactNode;
  side?: AnimatedSidebarProps['side'];
  header?: ReactNode;
  children?: ReactNode;
  className?: string;
  labels?: Partial<CalendarSidebarMessages>;
}

export function CalendarSidebar({
  groups,
  date: given,
  defaultDate,
  onDateChange,
  shown: givenShown,
  defaultShown = [],
  onShownChange,
  onAdd,
  account,
  side = 'right',
  header,
  children,
  className,
  labels,
}: CalendarSidebarProps) {
  const t = useMessages('calendarSidebar', calendarSidebarMessages, labels);
  const still = useReducedMotion();
  const [inner, setInner] = useState(defaultDate);
  const date = given ?? inner;
  const [innerShown, setInnerShown] = useState(defaultShown);
  const shown = givenShown ?? innerShown;
  const [shut, setShut] = useState<string[]>([]);

  return (
    <AnimatedSidebarProvider
      className={cn('min-h-0', className)}
      style={{ '--sidebar-width': '18.5rem', '--sidebar-width-mobile': '18.5rem' }}
    >
      <AnimatedSidebar
        ariaLabel={t('label')}
        side={side}
        collapsible="offcanvas"
        className="min-h-0"
        panelClassName="h-full"
      >
        {account ? (
          <AnimatedSidebarHeader className="h-14 justify-center border-b px-4 py-0">
            {account}
          </AnimatedSidebarHeader>
        ) : null}
        <AnimatedSidebarContent className="gap-0 p-0 [scrollbar-width:none]">
          <Calendar
            mode="single"
            required
            selected={date}
            defaultMonth={date}
            onSelect={(next: Date) => {
              if (given === undefined) setInner(next);
              onDateChange?.(next);
            }}
            className="mx-auto border-b px-2 py-3 [--day:2.375rem]"
          />
          {groups.map((group) => {
            const open = !shut.includes(group.name);
            return (
              <section key={group.name} className="border-b px-3 py-2">
                <h2>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() =>
                      setShut((all) =>
                        open ? [...all, group.name] : all.filter((name) => name !== group.name),
                      )
                    }
                    className="flex h-9 w-full items-center rounded-xl px-2 font-medium text-sm hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {group.name}
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        'ml-auto size-3.5 text-muted-foreground transition-transform motion-reduce:transition-none',
                        open && 'rotate-90',
                      )}
                    />
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: still ? 0 : 0.22, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      {group.calendars.map((calendar) => (
                        <li
                          key={calendar.id}
                          className="flex min-h-9 items-center justify-between gap-2 px-2"
                        >
                          <Checkbox
                            label={calendar.name}
                            checked={shown.includes(calendar.id)}
                            onCheckedChange={(on) => {
                              const next = on
                                ? [...shown, calendar.id]
                                : shown.filter((id) => id !== calendar.id);
                              if (givenShown === undefined) setInnerShown(next);
                              onShownChange?.(next);
                            }}
                          />
                          {calendar.dot ? (
                            <span
                              aria-hidden="true"
                              className={cn('size-2 rounded-full', calendar.dot)}
                            />
                          ) : null}
                        </li>
                      ))}
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </section>
            );
          })}
        </AnimatedSidebarContent>
        {onAdd ? (
          <AnimatedSidebarFooter className="border-t-0">
            <Button variant="secondary" onClick={onAdd} className="w-full">
              <Plus aria-hidden="true" />
              {t('add')}
            </Button>
          </AnimatedSidebarFooter>
        ) : null}
      </AnimatedSidebar>

      <AnimatedSidebarInset className="min-h-0 overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <div className="flex min-w-0 flex-1 items-center gap-2 text-sm">{header}</div>
          <AnimatedSidebarTrigger
            aria-label={t('toggle')}
            className="size-9 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <PanelRight
              aria-hidden="true"
              className={cn('size-4', side === 'left' && '-scale-x-100')}
            />
          </AnimatedSidebarTrigger>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </AnimatedSidebarInset>
    </AnimatedSidebarProvider>
  );
}
